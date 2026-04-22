"use client";

import Link from "next/link";
import { Lock, Star } from "lucide-react";
import { cn } from "@/lib/utils";

export function StageNode({
  stageId,
  title,
  stageType,
  order,
  stars,
  unlocked,
  scriptureColor,
}: {
  stageId: string;
  title: string;
  stageType: "normal" | "mini_test" | "gate";
  order: number;
  stars: 0 | 1 | 2 | 3;
  unlocked: boolean;
  scriptureColor: string;
}) {
  const node = (
    <div
      className={cn(
        "relative rounded-xl p-4 border transition-all",
        unlocked
          ? "bg-[var(--card)] border-gold-500/30 hover:shadow-lg hover:-translate-y-0.5"
          : "bg-ink-100/30 border-ink-200 opacity-60",
      )}
    >
      <div className="flex items-center gap-3">
        <div
          className={cn(
            "w-12 h-12 rounded-full flex items-center justify-center font-serif font-bold text-lg shrink-0",
            unlocked ? "text-paper-100" : "text-ink-400 bg-ink-200",
          )}
          style={
            unlocked
              ? {
                  background:
                    stageType === "mini_test"
                      ? `linear-gradient(135deg, ${scriptureColor}, #c73e3a)`
                      : stageType === "gate"
                      ? `linear-gradient(135deg, ${scriptureColor}, #6b4e8e)`
                      : `linear-gradient(135deg, ${scriptureColor}cc, ${scriptureColor})`,
                }
              : undefined
          }
        >
          {unlocked ? order : <Lock className="w-4 h-4" />}
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1.5 mb-0.5">
            {stageType === "mini_test" && (
              <span className="text-[10px] px-1.5 py-0.5 rounded bg-dansha-500/15 text-dansha-500 font-medium">
                小試煉
              </span>
            )}
            {stageType === "gate" && (
              <span className="text-[10px] px-1.5 py-0.5 rounded bg-purple-500/15 text-purple-500 font-medium">
                閉關
              </span>
            )}
          </div>
          <div className="font-serif font-semibold truncate">{title}</div>
          <div className="flex items-center gap-0.5 mt-1">
            {[1, 2, 3].map((i) => (
              <Star
                key={i}
                className={cn(
                  "w-3.5 h-3.5",
                  i <= stars ? "text-gold-500 fill-gold-500" : "text-ink-200",
                )}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  return unlocked ? <Link href={`/learn/stage/${stageId}`}>{node}</Link> : node;
}
