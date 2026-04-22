"use client";

import { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import { X } from "lucide-react";
import type { StageMeta } from "@/lib/content/types";
import { QuestionRenderer } from "./QuestionRenderer";
import { ExplanationCard } from "./ExplanationCard";
import { HealthBar } from "@/components/game/HealthBar";
import { StageResultModal } from "./StageResultModal";
import { useGameStore } from "@/store/gameStore";
import { calcStageXp, calcStageLingshi, calcStars } from "@/lib/game/xp-calculator";

const MAX_HEALTH = 5;

export function StagePlayer({ stage }: { stage: StageMeta }) {
  const router = useRouter();
  const addXp = useGameStore((s) => s.addXp);
  const addLingshi = useGameStore((s) => s.addLingshi);
  const recordStage = useGameStore((s) => s.recordStage);
  const touchStreak = useGameStore((s) => s.touchStreak);
  const existing = useGameStore((s) => s.stageRecords[stage.id]);

  const [index, setIndex] = useState(0);
  const [health, setHealth] = useState(MAX_HEALTH);
  const [correctCount, setCorrectCount] = useState(0);
  const [lastResult, setLastResult] = useState<"correct" | "wrong" | null>(null);
  const [done, setDone] = useState<null | { passed: boolean }>(null);
  const [startTime] = useState(Date.now());

  const current = stage.questions[index];
  const total = stage.questions.length;
  const firstTime = !existing;

  const onSubmit = (correct: boolean) => {
    setLastResult(correct ? "correct" : "wrong");
    if (correct) setCorrectCount((c) => c + 1);
    else setHealth((h) => h - 1);
  };

  const onNext = () => {
    setLastResult(null);
    if (health <= 0) {
      finalize(false);
      return;
    }
    if (index + 1 >= total) {
      finalize(true);
      return;
    }
    setIndex((i) => i + 1);
  };

  const finalize = (passed: boolean) => {
    const timeSpent = Math.floor((Date.now() - startTime) / 1000);
    const result = {
      correctCount,
      totalCount: total,
      timeSpentSec: timeSpent,
      firstTime,
    };
    if (passed) {
      const xp = calcStageXp(stage.baseXp, result);
      const ls = calcStageLingshi(stage.baseLingshi, result);
      const stars = calcStars(result);
      addXp(xp);
      addLingshi(ls);
      recordStage({
        stageId: stage.id,
        bestAccuracy: correctCount / total,
        stars,
        completedAt: new Date().toISOString(),
        attempts: 1,
      });
      touchStreak();
    }
    setDone({ passed });
  };

  const progress = useMemo(() => ((index + (lastResult ? 1 : 0)) / total) * 100, [index, lastResult, total]);

  if (done) {
    return (
      <StageResultModal
        passed={done.passed}
        stage={stage}
        correctCount={correctCount}
        totalCount={total}
        firstTime={firstTime}
        onRetry={() => {
          setIndex(0);
          setHealth(MAX_HEALTH);
          setCorrectCount(0);
          setLastResult(null);
          setDone(null);
        }}
        onExit={() => router.back()}
      />
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <header className="sticky top-0 z-10 bg-[var(--bg)]/95 backdrop-blur border-b border-[var(--border)]">
        <div className="max-w-3xl mx-auto flex items-center gap-4 px-4 py-3">
          <button
            onClick={() => {
              if (confirm("離開將失去本次進度，確定嗎？")) router.back();
            }}
            className="w-9 h-9 rounded-full hover:bg-ink-100 dark:hover:bg-ink-600 flex items-center justify-center"
            aria-label="離開"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="flex-1 h-2 rounded-full bg-ink-100 dark:bg-ink-600 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-gold-600 to-gold-400 transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
          <HealthBar current={health} max={MAX_HEALTH} />
        </div>
      </header>

      <main className="flex-1 max-w-3xl w-full mx-auto px-4 py-8">
        <div className="mb-6 flex items-center gap-2 text-xs text-ink-400">
          <span>第 {index + 1} / {total} 題</span>
          <span>・</span>
          <span>難度 {"★".repeat(current.difficulty)}</span>
        </div>

        <QuestionRenderer
          key={current.id}
          question={current}
          onSubmit={onSubmit}
        />

        {lastResult && (
          <ExplanationCard
            correct={lastResult === "correct"}
            explanation={current.explanation}
            onNext={onNext}
          />
        )}
      </main>
    </div>
  );
}
