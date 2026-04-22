// Edge Function：完成關卡後計算 XP、檢查升境界
// Deploy via: supabase functions deploy complete-stage

// @ts-nocheck  — Deno 環境，type-checking 在 Node 上無法解析
import { serve } from "https://deno.land/std@0.208.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.47.0";

interface Payload {
  stageId: number;
  correctCount: number;
  totalCount: number;
  timeSpentSec: number;
}

serve(async (req: Request) => {
  if (req.method !== "POST") {
    return new Response("Method not allowed", { status: 405 });
  }

  const authHeader = req.headers.get("Authorization");
  if (!authHeader) return new Response("Unauthorized", { status: 401 });

  const body: Payload = await req.json();
  const { stageId, correctCount, totalCount } = body;

  const supabase = createClient(
    Deno.env.get("SUPABASE_URL")!,
    Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!,
    { global: { headers: { Authorization: authHeader } } },
  );

  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return new Response("Unauthorized", { status: 401 });

  // fetch base reward server-side (防作弊)
  const { data: stage } = await supabase
    .from("stages")
    .select("base_xp_reward, base_lingshi_reward")
    .eq("id", stageId)
    .single();
  if (!stage) return new Response("Stage not found", { status: 404 });

  const accuracy = totalCount > 0 ? correctCount / totalCount : 0;
  const perfectMul = accuracy >= 0.9 ? 1.5 : 1;
  const xpGained = Math.floor(stage.base_xp_reward * accuracy * perfectMul);
  const lingshiGained = accuracy >= 0.6 ? stage.base_lingshi_reward : 0;
  const stars = accuracy >= 1 ? 3 : accuracy >= 0.8 ? 2 : accuracy >= 0.6 ? 1 : 0;

  await supabase.from("user_stage_progress").upsert(
    {
      user_id: user.id,
      stage_id: stageId,
      last_attempted_at: new Date().toISOString(),
      first_completed_at: accuracy >= 0.6 ? new Date().toISOString() : null,
      best_accuracy: accuracy,
      stars,
      attempts: 1,
    },
    { onConflict: "user_id,stage_id" },
  );

  const { data: xpRes } = await supabase.rpc("add_user_xp", {
    uid: user.id,
    xp: xpGained,
  });

  if (lingshiGained > 0) {
    await supabase
      .from("profiles")
      .update({ lingshi: (await getLingshi(supabase, user.id)) + lingshiGained })
      .eq("id", user.id);
  }

  return Response.json({
    xpGained,
    lingshiGained,
    stars,
    realmResult: xpRes?.[0],
  });
});

async function getLingshi(sb: ReturnType<typeof createClient>, uid: string) {
  const { data } = await sb.from("profiles").select("lingshi").eq("id", uid).single();
  return data?.lingshi ?? 0;
}
