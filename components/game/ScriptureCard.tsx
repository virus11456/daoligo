"use client";

import Link from "next/link";
import type { Scripture } from "@/lib/content/types";
import { cn } from "@/lib/utils";

export function ScriptureCard({
  scripture,
  progress = 0,
}: {
  scripture: Scripture;
  progress?: number;
}) {
  const locked = !scripture.available;
  const content = (
    <div
      className={cn(
        "relative group overflow-hidden rounded-xl border p-5 transition-all",
        locked
          ? "border-ink-200 bg-ink-100/30 cursor-not-allowed opacity-60"
          : "border-gold-500/30 bg-[var(--card)] hover:-translate-y-0.5 hover:shadow-xl",
      )}
      style={!locked ? { boxShadow: `inset 0 0 0 1px ${scripture.color}22` } : undefined}
    >
      <div className="flex items-start justify-between mb-3">
        <div
          className="w-14 h-14 rounded-lg flex items-center justify-center font-serif font-black text-3xl text-paper-100"
          style={{ background: `linear-gradient(135deg, ${scripture.color}, ${scripture.color}cc)` }}
        >
          {scripture.glyph}
        </div>
        <div className="text-right">
          <div className="text-[10px] text-ink-400">難度</div>
          <div className="text-sm text-gold-500">
            {"★".repeat(scripture.difficulty)}
            <span className="text-ink-300">{"★".repeat(5 - scripture.difficulty)}</span>
          </div>
        </div>
      </div>
      <h3 className="font-serif font-bold text-lg mb-1">
        {scripture.nameZh}
        <span className="text-sm text-ink-400">{scripture.nameEn}</span>
      </h3>
      <p className="text-sm text-ink-400 line-clamp-2 mb-4">
        {scripture.description}
      </p>
      {locked ? (
        <div className="text-xs text-ink-400 font-medium">◐ 尚未開啟</div>
      ) : (
        <>
          <div className="h-1.5 rounded-full bg-ink-100 dark:bg-ink-600 overflow-hidden">
            <div
              className="h-full rounded-full transition-all"
              style={{
                width: `${progress}%`,
                background: `linear-gradient(90deg, ${scripture.color}88, ${scripture.color})`,
              }}
            />
          </div>
          <div className="mt-1.5 text-xs text-ink-400">修行 {progress}%</div>
        </>
      )}
    </div>
  );

  if (locked) return content;
  return <Link href={`/learn/${scripture.id}`}>{content}</Link>;
}
