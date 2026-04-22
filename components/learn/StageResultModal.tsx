"use client";

import { Star } from "lucide-react";
import type { StageMeta } from "@/lib/content/types";
import { calcStageXp, calcStageLingshi, calcStars } from "@/lib/game/xp-calculator";
import { cn } from "@/lib/utils";

export function StageResultModal({
  passed,
  stage,
  correctCount,
  totalCount,
  firstTime,
  onRetry,
  onExit,
}: {
  passed: boolean;
  stage: StageMeta;
  correctCount: number;
  totalCount: number;
  firstTime: boolean;
  onRetry: () => void;
  onExit: () => void;
}) {
  const result = { correctCount, totalCount, timeSpentSec: 0, firstTime };
  const xp = passed ? calcStageXp(stage.baseXp, result) : 0;
  const lingshi = passed ? calcStageLingshi(stage.baseLingshi, result) : 0;
  const stars = passed ? calcStars(result) : 0;
  const accuracy = Math.round((correctCount / totalCount) * 100);

  return (
    <div className="fixed inset-0 z-50 bg-ink-900/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-[var(--card)] rounded-2xl border border-gold-500/30 shadow-2xl overflow-hidden">
        <div
          className={cn(
            "p-6 text-center border-b border-[var(--border)]",
            passed
              ? "bg-gradient-to-b from-gold-500/20 to-transparent"
              : "bg-gradient-to-b from-dansha-500/20 to-transparent",
          )}
        >
          <div className="font-brush text-4xl md:text-5xl mb-2">
            {passed ? "通關" : "試煉未竟"}
          </div>
          <div className="text-sm text-ink-400">
            {passed ? "道心更進一步" : "元神耗盡，再行參悟"}
          </div>

          {passed && (
            <div className="mt-4 flex items-center justify-center gap-1">
              {[1, 2, 3].map((i) => (
                <Star
                  key={i}
                  className={cn(
                    "w-8 h-8 transition-all",
                    i <= stars ? "text-gold-500 fill-gold-500 animate-qi-spark" : "text-ink-200",
                  )}
                  style={i <= stars ? { animationDelay: `${i * 100}ms` } : undefined}
                />
              ))}
            </div>
          )}
        </div>

        <div className="p-6 space-y-4">
          <div className="grid grid-cols-3 gap-3 text-center">
            <div>
              <div className="text-2xl font-serif font-bold text-qingshan-500">
                {correctCount}/{totalCount}
              </div>
              <div className="text-xs text-ink-400">答對</div>
            </div>
            <div>
              <div className="text-2xl font-serif font-bold text-gold-500">
                {accuracy}%
              </div>
              <div className="text-xs text-ink-400">正確率</div>
            </div>
            <div>
              <div className="text-2xl font-serif font-bold text-purple-500">
                {firstTime ? "初次" : "再訪"}
              </div>
              <div className="text-xs text-ink-400">挑戰</div>
            </div>
          </div>

          {passed && (
            <div className="rounded-lg border border-gold-500/30 bg-gold-500/5 p-4 space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-sm text-ink-400">獲得靈力</span>
                <span className="font-serif font-bold text-gold-500">+{xp} XP</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-ink-400">獲得靈石</span>
                <span className="font-serif font-bold text-gold-500">◇ {lingshi}</span>
              </div>
            </div>
          )}

          <div className="flex gap-3">
            <button
              onClick={onRetry}
              className="flex-1 h-11 rounded-lg border border-[var(--border)] font-medium hover:bg-ink-100 dark:hover:bg-ink-600"
            >
              再戰
            </button>
            <button
              onClick={onExit}
              className="flex-1 h-11 rounded-lg font-medium bg-gradient-to-b from-gold-400 to-gold-600 text-ink-900 hover:brightness-110"
            >
              回到道場
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
