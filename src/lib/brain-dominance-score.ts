import { BRAIN_DOMINANCE_ITEMS } from "./questions/brain-dominance.ts";

export interface BrainDominanceScores {
  leftScore: number;
  rightScore: number;
  type: "left" | "right" | "balanced";
}

function clamp(v: number): number {
  return Math.min(5, Math.max(1, Number(v) || 3));
}

export function computeBrainDominance(answers: Record<number, number>): BrainDominanceScores {
  let total = 0;
  for (const item of BRAIN_DOMINANCE_ITEMS) {
    const raw = clamp(answers[item.id]);
    total += item.rightBrained ? raw : 6 - raw;
  }
  const rightScore = Math.round((total / BRAIN_DOMINANCE_ITEMS.length) * 20);
  const leftScore = 100 - rightScore;
  const type = rightScore >= 68 ? "right" : rightScore <= 52 ? "left" : "balanced";
  return { leftScore, rightScore, type };
}
