"use client";

import { useMemo } from "react";
import { useGameStore } from "@/store/gameStore";
import { SCRIPTURES } from "@/lib/content/scriptures";
import { getScriptureStageCount, getScriptureStageIds } from "@/lib/content/registry";
import { ScriptureCard } from "@/components/game/ScriptureCard";
import { XPBar } from "@/components/game/XPBar";
import { RealmBadge } from "@/components/game/RealmBadge";
import { StreakFlame } from "@/components/game/StreakFlame";
import { LingshiBadge } from "@/components/game/LingshiBadge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { generateDailyQuests } from "@/lib/game/daily-quests";
import { CheckCircle2, Circle, Sparkles } from "lucide-react";
import { getRealmByXp } from "@/lib/game/realm-thresholds";

export function DashboardView() {
  const {
    daoName,
    totalXp,
    lingshi,
    xianyu,
    daoxinStreak,
    daoxinShields,
    stageRecords,
  } = useGameStore();

  const realm = getRealmByXp(totalXp);

  const todaySeed = useMemo(() => {
    const d = new Date();
    return parseInt(
      `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, "0")}${String(
        d.getDate(),
      ).padStart(2, "0")}`,
    );
  }, []);
  const quests = useMemo(() => generateDailyQuests(todaySeed), [todaySeed]);

  const progressByScripture = useMemo(() => {
    const map: Record<string, number> = {};
    for (const s of SCRIPTURES) {
      const total = getScriptureStageCount(s.id);
      if (total === 0) {
        map[s.id] = 0;
        continue;
      }
      const stageIds = getScriptureStageIds(s.id);
      const completed = stageIds.filter((id) => stageRecords[id]).length;
      map[s.id] = Math.round((completed / total) * 100);
    }
    return map;
  }, [stageRecords]);

  return (
    <div className="p-4 md:p-8 space-y-8">
      <header className="flex items-center justify-between">
        <div>
          <div className="text-sm text-ink-400">歡迎回道場</div>
          <h1 className="font-serif text-3xl font-bold mt-0.5">
            {daoName || "無名散修"}
          </h1>
          <div className="mt-1 text-xs font-brush text-gold-500">
            「{realm.tagline}」
          </div>
        </div>
        <StreakFlame streak={daoxinStreak} shields={daoxinShields} />
      </header>

      <section className="grid md:grid-cols-[auto_1fr] gap-5 items-center paper-texture rounded-2xl border border-[var(--border)] p-5">
        <RealmBadge xp={totalXp} size="lg" />
        <div className="flex-1 space-y-3">
          <div className="flex items-baseline gap-3 flex-wrap">
            <span className="font-serif text-2xl font-bold">{realm.name}</span>
            <span className="text-xs text-ink-400">第 {realm.id} 境</span>
            <span className="ml-auto flex gap-2">
              <LingshiBadge amount={lingshi} type="lingshi" />
              <LingshiBadge amount={xianyu} type="xianyu" />
            </span>
          </div>
          <XPBar xp={totalXp} />
        </div>
      </section>

      <section>
        <div className="flex items-center gap-2 mb-4">
          <Sparkles className="w-5 h-5 text-gold-500" />
          <h2 className="font-serif text-xl font-bold">每日修煉</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-3">
          {quests.map((q) => {
            const done = q.current >= q.target;
            return (
              <Card key={q.id} className="relative">
                <CardContent className="flex items-start gap-3">
                  {done ? (
                    <CheckCircle2 className="w-6 h-6 text-qingshan-500 shrink-0 mt-0.5" />
                  ) : (
                    <Circle className="w-6 h-6 text-ink-300 shrink-0 mt-0.5" />
                  )}
                  <div className="flex-1">
                    <div className="font-serif font-bold">{q.title}</div>
                    <div className="text-xs text-ink-400 mt-0.5">{q.description}</div>
                    <div className="flex items-center gap-3 mt-2 text-xs">
                      <span className="text-gold-500 font-medium">+{q.xpReward} XP</span>
                      <span className="text-gold-500 font-medium">◇ {q.lingshiReward}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      <section>
        <h2 className="font-serif text-xl font-bold mb-4">五術道典</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {SCRIPTURES.map((s) => (
            <ScriptureCard
              key={s.id}
              scripture={s}
              progress={progressByScripture[s.id] ?? 0}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
