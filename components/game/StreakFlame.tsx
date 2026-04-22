"use client";

import { Flame } from "lucide-react";
import { cn } from "@/lib/utils";

export function StreakFlame({
  streak,
  shields = 0,
  className,
}: {
  streak: number;
  shields?: number;
  className?: string;
}) {
  const active = streak > 0;

  return (
    <div className={cn("inline-flex items-center gap-2", className)}>
      <div className="relative">
        <Flame
          className={cn(
            "w-7 h-7 transition-all",
            active ? "text-dansha-400 animate-flame" : "text-ink-400",
          )}
          fill={active ? "currentColor" : "none"}
        />
        {active && (
          <span className="absolute -inset-1 rounded-full blur-md bg-dansha-400/40 -z-10" />
        )}
      </div>
      <div className="leading-tight">
        <div className="font-serif font-bold text-lg">
          {streak} <span className="text-sm text-ink-400">天</span>
        </div>
        <div className="text-[10px] text-ink-400">
          {active ? "道心不滅" : "道心未燃"}
          {shields > 0 && ` ・護盾 ×${shields}`}
        </div>
      </div>
    </div>
  );
}
