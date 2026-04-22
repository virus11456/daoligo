import { notFound } from "next/navigation";
import { getStage } from "@/lib/content/registry";
import { StagePlayer } from "@/components/learn/StagePlayer";

export default async function StagePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const stage = getStage(id);
  if (!stage) notFound();
  return <StagePlayer stage={stage} />;
}
