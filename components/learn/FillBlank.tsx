"use client";

import { useMemo, useState } from "react";
import type { FillBlankQ } from "@/lib/content/types";
import { cn } from "@/lib/utils";

export function FillBlank({
  question,
  onSubmit,
}: {
  question: FillBlankQ;
  onSubmit: (correct: boolean) => void;
}) {
  const promptParts = useMemo(() => question.prompt.split("___"), [question]);
  const blankCount = promptParts.length - 1;

  const [filled, setFilled] = useState<(string | null)[]>(() => Array(blankCount).fill(null));
  const [submitted, setSubmitted] = useState(false);

  const usedWords = new Set(filled.filter(Boolean) as string[]);

  const pickWord = (word: string) => {
    if (submitted) return;
    if (usedWords.has(word)) return;
    const nextIdx = filled.findIndex((v) => v === null);
    if (nextIdx === -1) return;
    const copy = [...filled];
    copy[nextIdx] = word;
    setFilled(copy);
  };

  const removeBlank = (i: number) => {
    if (submitted) return;
    const copy = [...filled];
    copy[i] = null;
    setFilled(copy);
  };

  const handleSubmit = () => {
    if (submitted) return;
    if (filled.some((v) => v === null)) return;
    const correct = filled.every((v, i) => v === question.blanks[i]);
    setSubmitted(true);
    onSubmit(correct);
  };

  return (
    <div className="space-y-6">
      <h2 className="font-serif text-xl md:text-2xl font-bold leading-loose">
        {promptParts.map((part, i) => (
          <span key={i}>
            {part}
            {i < blankCount && (
              <button
                onClick={() => removeBlank(i)}
                disabled={submitted}
                className={cn(
                  "inline-block min-w-[4em] mx-1 px-3 py-1 rounded-md border-2 border-dashed font-serif text-center align-middle",
                  filled[i] === null
                    ? "border-gold-500 text-ink-400 bg-gold-500/5"
                    : submitted && filled[i] === question.blanks[i]
                    ? "border-qingshan-500 bg-qingshan-500/15 text-qingshan-500 border-solid"
                    : submitted
                    ? "border-dansha-500 bg-dansha-500/15 text-dansha-500 border-solid"
                    : "border-gold-500 bg-gold-500/15 text-ink-800 dark:text-paper-100 border-solid",
                )}
              >
                {filled[i] ?? "　　"}
              </button>
            )}
          </span>
        ))}
      </h2>

      <div>
        <div className="text-xs text-ink-400 font-medium mb-2">詞庫（點擊填入空格）</div>
        <div className="flex flex-wrap gap-2">
          {question.bank.map((word) => {
            const used = usedWords.has(word);
            return (
              <button
                key={word}
                onClick={() => pickWord(word)}
                disabled={submitted || used}
                className={cn(
                  "px-4 py-2 rounded-lg border-2 font-medium transition-all",
                  used
                    ? "border-[var(--border)] bg-ink-100/30 text-ink-300 opacity-50"
                    : "border-gold-500/40 bg-[var(--card)] hover:border-gold-500 hover:bg-gold-500/10",
                )}
              >
                {word}
              </button>
            );
          })}
        </div>
      </div>

      {!submitted && (
        <div className="flex justify-end">
          <button
            onClick={handleSubmit}
            disabled={filled.some((v) => v === null)}
            className={cn(
              "px-6 h-11 rounded-lg font-medium transition-all",
              filled.some((v) => v === null)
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
