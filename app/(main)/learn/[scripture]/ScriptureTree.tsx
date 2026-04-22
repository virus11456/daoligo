"use client";

import type { Chapter, StageMeta } from "@/lib/content/types";
import { StageNode } from "@/components/game/StageNode";
import { useGameStore } from "@/store/gameStore";
import { Lock } from "lucide-react";

export function ScriptureTree({
  chapters,
  scriptureColor,
}: {
  chapters: (Chapter & { stages: StageMeta[] })[];
  scriptureColor: string;
}) {
  const stageRecords = useGameStore((s) => s.stageRecords);

  const isStageUnlocked = (chStages: StageMeta[], stageIndex: number, chapterLocked: boolean) => {
    if (chapterLocked) return false;
    if (stageIndex === 0) return true;
    const prev = chStages[stageIndex - 1];
    return !!stageRecords[prev.id];
  };

  return (
    <div className="space-y-10">
      {chapters.map((ch, chIdx) => {
        const locked = ch.isPremium;
        return (
          <div key={ch.id}>
            <div className="flex items-center gap-3 mb-4">
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center font-serif font-bold text-paper-100 shrink-0"
                style={{ backgroundColor: scriptureColor }}
              >
                {chIdx + 1}
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-serif font-bold text-lg">{ch.title}</div>
                <div className="text-xs text-ink-400 truncate">{ch.description}</div>
              </div>
              {locked && (
                <span className="ml-auto inline-flex items-center gap-1 text-xs text-purple-500 bg-purple-500/10 px-2 py-1 rounded-md shrink-0">
                  <Lock className="w-3 h-3" /> 真人會員
                </span>
              )}
            </div>

            <div
              className="relative ml-4 pl-8 border-l-2 border-dashed"
              style={{ borderColor: `${scriptureColor}44` }}
            >
              <div className="space-y-4">
                {ch.stages.map((stage, i) => (
                  <div key={stage.id} className="relative">
                    <span
                      className="absolute -left-[2.25rem] top-1/2 w-6 h-0.5"
                      style={{ backgroundColor: `${scriptureColor}44` }}
                    />
                    <StageNode
                      stageId={stage.id}
                      title={stage.title}
                      stageType={stage.stageType}
                      order={stage.order}
                      stars={stageRecords[stage.id]?.stars ?? 0}
                      unlocked={isStageUnlocked(ch.stages, i, locked)}
                      scriptureColor={scriptureColor}
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
