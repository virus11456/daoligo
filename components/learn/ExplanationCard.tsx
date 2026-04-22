"use client";

import { cn } from "@/lib/utils";
import { CheckCircle2, XCircle } from "lucide-react";

export function ExplanationCard({
  correct,
  explanation,
  onNext,
}: {
  correct: boolean;
  explanation: string;
  onNext: () => void;
}) {
  return (
    <div
      className={cn(
        "mt-6 rounded-xl border-2 overflow-hidden",
        correct
          ? "border-qingshan-500 bg-qingshan-500/10"
          : "border-dansha-500 bg-dansha-500/10 animate-tremor",
      )}
    >
      <div className="p-5">
        <div className="flex items-start gap-3">
          {correct ? (
            <CheckCircle2 className="w-6 h-6 text-qingshan-500 shrink-0 mt-0.5" />
          ) : (
            <XCircle className="w-6 h-6 text-dansha-500 shrink-0 mt-0.5" />
          )}
          <div className="flex-1">
            <div
              className={cn(
                "font-serif font-bold text-lg mb-2",
                correct ? "text-qingshan-500" : "text-dansha-500",
              )}
            >
              {correct ? "道心通透！" : "道阻且長，再參悟一次"}
            </div>
            <p className="text-sm leading-relaxed text-ink-800 dark:text-paper-100">
              {explanation}
            </p>
          </div>
        </div>
      </div>
      <div className="px-5 pb-5">
        <button
          onClick={onNext}
          className={cn(
            "w-full h-11 rounded-lg font-medium text-paper-100 transition-all",
            correct
              ? "bg-qingshan-500 hover:bg-qingshan-400"
              : "bg-dansha-500 hover:bg-dansha-400",
          )}
        >
          繼續 →
        </button>
      </div>
    </div>
  );
}
