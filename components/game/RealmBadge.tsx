"use client";

import { getRealmByXp } from "@/lib/game/realm-thresholds";
import { cn } from "@/lib/utils";

export function RealmBadge({
  xp,
  size = "md",
  className,
}: {
  xp: number;
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const realm = getRealmByXp(xp);
  const sizes = {
    sm: "w-12 h-12 text-sm",
    md: "w-16 h-16 text-base",
    lg: "w-24 h-24 text-xl",
  };

  return (
    <div
      className={cn(
        "relative inline-flex items-center justify-center rounded-full font-serif font-bold shadow-lg",
        "border-2 border-gold-500/50",
        sizes[size],
        className,
      )}
      style={{
        background: `radial-gradient(circle, ${realm.color}55 0%, ${realm.color}99 80%)`,
        color: realm.color,
      }}
      aria-label={`境界：${realm.name}`}
    >
      <span className="relative z-10 text-ink-800 dark:text-paper-100 drop-shadow">
        {realm.name}
      </span>
      <span
        className="absolute inset-0 rounded-full opacity-30 animate-ink-bloom"
        style={{ background: `radial-gradient(circle, ${realm.color}, transparent 70%)` }}
      />
    </div>
  );
}
