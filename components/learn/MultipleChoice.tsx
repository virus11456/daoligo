"use client";

import { useState } from "react";
import type { MultipleChoiceQ } from "@/lib/content/types";
import { cn } from "@/lib/utils";

export function MultipleChoice({
  question,
  onSubmit,
}: {
  question: MultipleChoiceQ;
  onSubmit: (correct: boolean) => void;
}) {
  const [selected, setSelected] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    if (selected === null || submitted) return;
    setSubmitted(true);
    onSubmit(selected === question.correctIndex);
  };

  return (
    <div className="space-y-6">
      <h2 className="font-serif text-xl md:text-2xl font-bold leading-relaxed">
        {question.prompt}
      </h2>

      <div className="space-y-3">
        {question.options.map((opt, i) => {
          const isSelected = selected === i;
          const isCorrect = submitted && i === question.correctIndex;
          const isWrong = submitted && isSelected && i !== question.correctIndex;
          return (
            <button
              key={i}
              disabled={submitted}
              onClick={() => setSelected(i)}
              className={cn(
                "w-full text-left p-4 rounded-lg border-2 transition-all font-medium",
                !submitted && isSelected &&
                  "border-gold-500 bg-gold-500/10",
                !submitted && !isSelected &&
                  "border-[var(--border)] hover:border-gold-500/50 bg-[var(--card)]",
                isCorrect && "border-qingshan-500 bg-qingshan-500/15",
                isWrong && "border-dansha-500 bg-dansha-500/15",
                submitted && !isCorrect && !isWrong && "opacity-50",
              )}
            >
              <div className="flex items-center gap-3">
                <span
                  className={cn(
                    "w-7 h-7 rounded-full border-2 flex items-center justify-center font-serif text-sm shrink-0",
                    isSelected && !submitted && "border-gold-500 text-gold-500",
                    isCorrect && "border-qingshan-500 text-qingshan-500",
                    isWrong && "border-dansha-500 text-dansha-500",
                    !isSelected && !submitted && "border-ink-200 text-ink-400",
                  )}
                >
                  {String.fromCharCode(65 + i)}
                </span>
                <span>{opt}</span>
              </div>
            </button>
          );
        })}
      </div>

      {!submitted && (
        <div className="flex justify-end">
          <button
            onClick={handleSubmit}
            disabled={selected === null}
            className={cn(
              "px-6 h-11 rounded-lg font-medium transition-all",
              selected === null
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
