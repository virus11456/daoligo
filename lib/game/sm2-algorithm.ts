export type Quality = 0 | 1 | 2 | 3 | 4 | 5;

export interface SRSCard {
  easeFactor: number;
  intervalDays: number;
  repetitions: number;
  nextReviewDate: string;
}

export function initialSRS(today = new Date()): SRSCard {
  return {
    easeFactor: 2.5,
    intervalDays: 1,
    repetitions: 0,
    nextReviewDate: addDays(today, 1),
  };
}

export function updateSRS(card: SRSCard, quality: Quality, today = new Date()): SRSCard {
  const { easeFactor: ef, repetitions: n, intervalDays } = card;
  const newEF = Math.max(
    1.3,
    ef + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02)),
  );

  if (quality < 3) {
    return {
      easeFactor: newEF,
      intervalDays: 1,
      repetitions: 0,
      nextReviewDate: addDays(today, 1),
    };
  }

  let nextInterval: number;
  if (n === 0) nextInterval = 1;
  else if (n === 1) nextInterval = 3;
  else nextInterval = Math.round(intervalDays * newEF);

  return {
    easeFactor: newEF,
    intervalDays: nextInterval,
    repetitions: n + 1,
    nextReviewDate: addDays(today, nextInterval),
  };
}

function addDays(d: Date, days: number): string {
  const nd = new Date(d);
  nd.setDate(nd.getDate() + days);
  return nd.toISOString().slice(0, 10);
}
