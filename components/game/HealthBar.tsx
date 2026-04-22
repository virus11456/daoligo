"use client";

import { cn } from "@/lib/utils";

export function HealthBar({
  current,
  max = 5,
  className,
}: {
  current: number;
  max?: number;
  className?: string;
}) {
  return (
    <div className={cn("flex items-center gap-1", className)} aria-label={`元神 ${current}/${max}`}>
      {Array.from({ length: max }).map((_, i) => {
        const alive = i < current;
        return (
          <div
            key={i}
            className={cn(
              "w-4 h-4 rounded-full border transition-all",
              alive
                ? "bg-dansha-500 border-dansha-500 shadow-[0_0_8px_rgba(199,62,58,0.6)]"
                : "bg-transparent border-ink-400/50",
            )}
          />
        );
      })}
    </div>
  );
}
