export type StageResult = {
  correctCount: number;
  totalCount: number;
  timeSpentSec: number;
  firstTime: boolean;
};

export function calcStageXp(baseXp: number, result: StageResult): number {
  const accuracy = result.totalCount > 0 ? result.correctCount / result.totalCount : 0;
  const perfect = accuracy >= 0.9 ? 1.5 : 1;
  const firstTime = result.firstTime ? 1 : 0.5;
  return Math.floor(baseXp * accuracy * perfect * firstTime);
}

export function calcStageLingshi(baseLingshi: number, result: StageResult): number {
  const accuracy = result.totalCount > 0 ? result.correctCount / result.totalCount : 0;
  if (accuracy < 0.6) return 0;
  return Math.floor(baseLingshi * (result.firstTime ? 1 : 0.25));
}

export function calcStars(result: StageResult): 0 | 1 | 2 | 3 {
  const acc = result.totalCount > 0 ? result.correctCount / result.totalCount : 0;
  if (acc >= 1) return 3;
  if (acc >= 0.8) return 2;
  if (acc >= 0.6) return 1;
  return 0;
}
