"use client";

import { useMemo, useState } from "react";
import { ArrowDown, ArrowUp } from "lucide-react";
import type { OrderingQ } from "@/lib/content/types";
import { cn } from "@/lib/utils";

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function Ordering({
  question,
  onSubmit,
}: {
  question: OrderingQ;
  onSubmit: (correct: boolean) => void;
}) {
  const initial = useMemo(() => {
    let shuffled = shuffle(question.items);
    if (JSON.stringify(shuffled) === JSON.stringify(question.items)) {
      shuffled = shuffle(question.items);
    }
    return shuffled;
  }, [question]);

  const [items, setItems] = useState(initial);
  const [submitted, setSubmitted] = useState(false);

  const move = (index: number, delta: -1 | 1) => {
    const newIndex = index + delta;
    if (newIndex < 0 || newIndex >= items.length) return;
    const copy = [...items];
    [copy[index], copy[newIndex]] = [copy[newIndex], copy[index]];
    setItems(copy);
  };

  const handleSubmit = () => {
    if (submitted) return;
    const correct = JSON.stringify(items) === JSON.stringify(question.items);
    setSubmitted(true);
    onSubmit(correct);
  };

  return (
    <div className="space-y-6">
      <h2 className="font-serif text-xl md:text-2xl font-bold leading-relaxed">
        {question.prompt}
      </h2>

      <div className="space-y-2">
        {items.map((item, i) => {
          const correctIndex = question.items.indexOf(item);
          const isCorrect = submitted && correctIndex === i;
          const isWrong = submitted && correctIndex !== i;
          return (
            <div
              key={item}
              className={cn(
                "flex items-center gap-3 p-3 rounded-lg border-2 bg-[var(--card)]",
                isCorrect && "border-qingshan-500 bg-qingshan-500/15",
                isWrong && "border-dansha-500 bg-dansha-500/15",
                !submitted && "border-[var(--border)]",
              )}
            >
              <span className="w-8 h-8 rounded-full bg-gold-500/15 text-gold-500 flex items-center justify-center font-serif text-sm font-bold">
                {i + 1}
              </span>
              <span className="flex-1 font-medium">{item}</span>
              {!submitted && (
                <div className="flex flex-col gap-0.5">
                  <button
                    onClick={() => move(i, -1)}
                    disabled={i === 0}
                    className="w-6 h-6 rounded hover:bg-ink-100 dark:hover:bg-ink-600 disabled:opacity-30"
                    aria-label="上移"
                  >
                    <ArrowUp className="w-3.5 h-3.5 mx-auto" />
                  </button>
                  <button
                    onClick={() => move(i, 1)}
                    disabled={i === items.length - 1}
                    className="w-6 h-6 rounded hover:bg-ink-100 dark:hover:bg-ink-600 disabled:opacity-30"
                    aria-label="下移"
                  >
                    <ArrowDown className="w-3.5 h-3.5 mx-auto" />
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {!submitted && (
        <div className="flex justify-end">
          <button
            onClick={handleSubmit}
            className="px-6 h-11 rounded-lg font-medium bg-gradient-to-b from-gold-400 to-gold-600 text-ink-900 hover:brightness-110"
          >
            提交答案
          </button>
        </div>
      )}
    </div>
  );
}
