export type ScriptureId = "shan" | "yi" | "ming" | "xiang" | "bu";

export type Scripture = {
  id: ScriptureId;
  nameZh: string;
  nameEn: string;
  glyph: string;
  description: string;
  color: string;
  difficulty: 1 | 2 | 3 | 4 | 5;
  available: boolean;
};

export type Sect = {
  id: string;
  scriptureId: ScriptureId;
  nameZh: string;
  description: string;
  difficulty: 1 | 2 | 3 | 4 | 5;
  isPremium: boolean;
};

export type Chapter = {
  id: string;
  sectId: string;
  title: string;
  description: string;
  order: number;
  isPremium: boolean;
};

export type StageMeta = {
  id: string;
  chapterId: string;
  title: string;
  stageType: "normal" | "mini_test" | "gate";
  order: number;
  baseXp: number;
  baseLingshi: number;
  questions: Question[];
};

export type QuestionType =
  | "multiple_choice"
  | "matching"
  | "ordering"
  | "fill_blank";

export type Question =
  | MultipleChoiceQ
  | MatchingQ
  | OrderingQ
  | FillBlankQ;

export type MultipleChoiceQ = {
  id: string;
  type: "multiple_choice";
  difficulty: 1 | 2 | 3 | 4 | 5;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  tags?: string[];
};

export type MatchingQ = {
  id: string;
  type: "matching";
  difficulty: 1 | 2 | 3 | 4 | 5;
  prompt: string;
  pairs: { left: string; right: string }[];
  explanation: string;
  tags?: string[];
};

export type OrderingQ = {
  id: string;
  type: "ordering";
  difficulty: 1 | 2 | 3 | 4 | 5;
  prompt: string;
  items: string[]; // items in correct order; UI shuffles
  explanation: string;
  tags?: string[];
};

export type FillBlankQ = {
  id: string;
  type: "fill_blank";
  difficulty: 1 | 2 | 3 | 4 | 5;
  prompt: string; // contains ___ for blank placeholders
  blanks: string[]; // correct answers in order
  bank: string[]; // word bank (includes correct + distractors)
  explanation: string;
  tags?: string[];
};
