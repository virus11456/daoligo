"use client";

import type { Question } from "@/lib/content/types";
import { MultipleChoice } from "./MultipleChoice";
import { MatchingPairs } from "./MatchingPairs";
import { Ordering } from "./Ordering";
import { FillBlank } from "./FillBlank";

export function QuestionRenderer({
  question,
  onSubmit,
}: {
  question: Question;
  onSubmit: (correct: boolean) => void;
}) {
  switch (question.type) {
    case "multiple_choice":
      return <MultipleChoice question={question} onSubmit={onSubmit} />;
    case "matching":
      return <MatchingPairs question={question} onSubmit={onSubmit} />;
    case "ordering":
      return <Ordering question={question} onSubmit={onSubmit} />;
    case "fill_blank":
      return <FillBlank question={question} onSubmit={onSubmit} />;
    default:
      return <div className="text-dansha-500">未知題型</div>;
  }
}
