import { CHRONOTYPE_ITEMS } from "./questions/chronotype.ts";

export interface ChronotypeScores {
  score: number;
  type: "morning" | "intermediate" | "evening";
}

function clamp(v: number): number {
  return Math.min(5, Math.max(1, Number(v) || 3));
}

export function computeChronotype(answers: Record<number, number>): ChronotypeScores {
  let total = 0;
  for (const item of CHRONOTYPE_ITEMS) {
    const raw = clamp(answers[item.id]);
    total += item.morningness ? raw : 6 - raw;
  }
  const score = Math.max(12, Math.min(60, total));
  const type = score >= 48 ? "morning" : score >= 34 ? "intermediate" : "evening";
  return { score, type };
}
