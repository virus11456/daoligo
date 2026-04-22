"use client";

import { progressToNextRealm } from "@/lib/game/realm-thresholds";
import { cn } from "@/lib/utils";

export function XPBar({ xp, className }: { xp: number; className?: string }) {
  const { percent, remaining, current, next } = progressToNextRealm(xp);
  const isMax = current.id === next.id;

  return (
    <div className={cn("w-full", className)}>
      <div className="flex justify-between text-xs mb-1.5 text-ink-400">
        <span className="font-serif">
          靈力 <span className="text-gold-500 font-semibold">{xp.toLocaleString()}</span>
        </span>
        <span>
          {isMax ? "已至大乘" : <>距 <span className="text-gold-500">{next.name}</span> 尚需 {remaining.toLocaleString()} 靈力</>}
        </span>
      </div>
      <div className="relative h-3 rounded-full bg-ink-100 dark:bg-ink-600 overflow-hidden">
        <div
          className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-gold-600 via-gold-400 to-gold-500"
          style={{ width: `${percent}%` }}
        />
        <div
          className="absolute inset-y-0 left-0 rounded-full opacity-40"
          style={{
            width: `${percent}%`,
            background: "linear-gradient(180deg, rgba(255,255,255,0.45), transparent)",
          }}
        />
      </div>
    </div>
  );
}
