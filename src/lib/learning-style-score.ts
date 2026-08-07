import { LEARNING_STYLE_CATEGORIES, LEARNING_STYLE_ITEMS } from "./questions/learning-style.ts";

export interface LearningStyleScores {
  visualScore: number;
  auditoryScore: number;
  kinestheticScore: number;
  type: "visual" | "auditory" | "kinesthetic" | "mixed";
}

function clamp(v: number): number {
  return Math.min(5, Math.max(1, Number(v) || 3));
}

export function computeLearningStyle(answers: Record<number, number>): LearningStyleScores {
  const buckets: Record<string, number[]> = {};
  for (const c of LEARNING_STYLE_CATEGORIES) buckets[c.key] = [];
  for (const item of LEARNING_STYLE_ITEMS) {
    buckets[item.category].push(clamp(answers[item.id]));
  }
  const pct = (values: number[]) => Math.round((values.reduce((a, b) => a + b, 0) / Math.max(1, values.length)) * 20);
  const scores = {
    visualScore: pct(buckets.visual),
    auditoryScore: pct(buckets.auditory),
    kinestheticScore: pct(buckets.kinesthetic),
  };
  const sorted = Object.entries(scores).sort((a, b) => b[1] - a[1]);
  const type =
    sorted.length >= 2 && sorted[0][1] - sorted[1][1] <= 10
      ? "mixed"
      : (sorted[0][0].replace("Score", "") as LearningStyleScores["type"]);
  return { ...scores, type };
}
