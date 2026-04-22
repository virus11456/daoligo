"use client";

import { useMemo, useState } from "react";
import type { MatchingQ } from "@/lib/content/types";
import { cn } from "@/lib/utils";

type Side = "left" | "right";

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function MatchingPairs({
  question,
  onSubmit,
}: {
  question: MatchingQ;
  onSubmit: (correct: boolean) => void;
}) {
  const leftItems = useMemo(() => shuffle(question.pairs.map((p) => p.left)), [question]);
  const rightItems = useMemo(() => shuffle(question.pairs.map((p) => p.right)), [question]);

  const [matches, setMatches] = useState<Record<string, string>>({});
  const [active, setActive] = useState<{ side: Side; value: string } | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const pick = (side: Side, value: string) => {
    if (submitted) return;
    if (!active) {
      setActive({ side, value });
      return;
    }
    if (active.side === side) {
      setActive({ side, value });
      return;
    }
    const left = active.side === "left" ? active.value : value;
    const right = active.side === "right" ? active.value : value;
    const next = { ...matches, [left]: right };
    setMatches(next);
    setActive(null);
  };

  const handleSubmit = () => {
    if (submitted) return;
    const allMatched = leftItems.every((l) => matches[l]);
    if (!allMatched) return;
    const correct = question.pairs.every((p) => matches[p.left] === p.right);
    setSubmitted(true);
    onSubmit(correct);
  };

  const matchColorMap = useMemo(() => {
    const palette = ["#c9a961", "#6b4e8e", "#52796f", "#c73e3a", "#8b6fae", "#6b998c"];
    const map: Record<string, string> = {};
    Object.entries(matches).forEach(([l], i) => {
      map[l] = palette[i % palette.length];
    });
    return map;
  }, [matches]);

  const rightToLeft = Object.fromEntries(
    Object.entries(matches).map(([l, r]) => [r, l]),
  );

  return (
    <div className="space-y-6">
      <h2 className="font-serif text-xl md:text-2xl font-bold leading-relaxed">
        {question.prompt}
      </h2>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <div className="text-xs text-ink-400 font-medium">左列</div>
          {leftItems.map((item) => {
            const isActive = active?.side === "left" && active.value === item;
            const color = matchColorMap[item];
            const isCorrect =
              submitted &&
              matches[item] === question.pairs.find((p) => p.left === item)?.right;
            return (
              <button
                key={item}
                onClick={() => pick("left", item)}
                disabled={submitted}
                className={cn(
                  "w-full p-3 rounded-lg border-2 text-left font-medium transition-all",
                  isActive && "border-gold-500 bg-gold-500/10",
                  !isActive && !matches[item] && "border-[var(--border)] bg-[var(--card)] hover:border-gold-500/50",
                  matches[item] && !submitted && "border-[var(--border)] bg-[var(--card)]",
                  submitted && isCorrect && "border-qingshan-500 bg-qingshan-500/15",
                  submitted && !isCorrect && matches[item] && "border-dansha-500 bg-dansha-500/15",
                )}
                style={matches[item] && !submitted && color ? { borderColor: color } : undefined}
              >
                <div className="flex items-center justify-between">
                  <span>{item}</span>
                  {matches[item] && (
                    <span className="text-xs text-ink-400">→ {matches[item]}</span>
                  )}
                </div>
              </button>
            );
          })}
        </div>

        <div className="space-y-2">
          <div className="text-xs text-ink-400 font-medium">右列</div>
          {rightItems.map((item) => {
            const leftMatched = rightToLeft[item];
            const isActive = active?.side === "right" && active.value === item;
            const color = leftMatched ? matchColorMap[leftMatched] : undefined;
            return (
              <button
                key={item}
                onClick={() => pick("right", item)}
                disabled={submitted}
                className={cn(
                  "w-full p-3 rounded-lg border-2 text-left font-medium transition-all",
                  isActive && "border-gold-500 bg-gold-500/10",
                  !isActive && !leftMatched && "border-[var(--border)] bg-[var(--card)] hover:border-gold-500/50",
                  leftMatched && "border-[var(--border)] bg-[var(--card)]",
                )}
                style={leftMatched && !submitted && color ? { borderColor: color } : undefined}
              >
                {item}
              </button>
            );
          })}
        </div>
      </div>

      {!submitted && (
        <div className="flex items-center justify-between">
          <span className="text-xs text-ink-400">
            點選左右兩列完成配對・已配對 {Object.keys(matches).length} / {leftItems.length}
          </span>
          <button
            onClick={handleSubmit}
            disabled={Object.keys(matches).length !== leftItems.length}
            className={cn(
              "px-6 h-11 rounded-lg font-medium transition-all",
              Object.keys(matches).length !== leftItems.length
                ? "bg-ink-200 text-ink-400 cursor-not-allowed"
                : "bg-gradient-to-b from-gold-400 to-gold-600 text-ink-900 hover:brightness-110",
            )}
          >
            提交答案
          </button>
        </div>
      )}
    </div>
  );
}
