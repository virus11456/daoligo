import * as React from "react";
import { cn } from "@/lib/utils";

type Tone = "neutral" | "gold" | "purple" | "dansha" | "qingshan";

const toneClasses: Record<Tone, string> = {
  neutral: "bg-ink-100 text-ink-800 dark:bg-ink-600 dark:text-paper-100",
  gold: "bg-gold-500/15 text-gold-700 dark:text-gold-400 border border-gold-500/30",
  purple: "bg-purple-500/15 text-purple-500 border border-purple-500/30",
  dansha: "bg-dansha-500/15 text-dansha-500 border border-dansha-500/30",
  qingshan: "bg-qingshan-500/15 text-qingshan-500 border border-qingshan-500/30",
};

export function Badge({
  tone = "neutral",
  className,
  ...props
}: React.HTMLAttributes<HTMLSpanElement> & { tone?: Tone }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-xs font-medium",
        toneClasses[tone],
        className,
      )}
      {...props}
    />
  );
}
