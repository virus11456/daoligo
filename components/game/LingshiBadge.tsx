"use client";

import { cn } from "@/lib/utils";

export function LingshiBadge({
  amount,
  type = "lingshi",
  className,
}: {
  amount: number;
  type?: "lingshi" | "xianyu";
  className?: string;
}) {
  const isJade = type === "xianyu";
  return (
    <div
      className={cn(
        "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border text-sm font-medium",
        isJade
          ? "border-purple-500/30 bg-purple-500/10 text-purple-500"
          : "border-gold-500/30 bg-gold-500/10 text-gold-700 dark:text-gold-400",
        className,
      )}
    >
      <span className="text-xs">{isJade ? "◆" : "◇"}</span>
      <span>{amount.toLocaleString()}</span>
      <span className="text-[10px] opacity-70">{isJade ? "仙玉" : "靈石"}</span>
    </div>
  );
}
