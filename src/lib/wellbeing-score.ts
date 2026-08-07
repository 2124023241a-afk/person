import { WELLBEING_ITEMS } from "./questions/wellbeing.ts";

export interface WellbeingScores {
  stressRaw: number;
  stressScore: number;
  satisfactionRaw: number;
  satisfactionScore: number;
  meaningRaw: number;
  meaningScore: number;
  positiveAffect: number;
  negativeAffect: number;
  emotionalBalance: number;
  wellbeingIndex: number;
}

function clamp(v: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, v));
}

export function computeWellbeingScores(answers: Record<number, number>): WellbeingScores {
  let stressRaw = 0;
  let satisfactionRaw = 0;
  let meaningRaw = 0;
  let positiveAffect = 0;
  let negativeAffect = 0;

  for (const item of WELLBEING_ITEMS) {
    if (item.group === "attention") continue;
    const raw = clamp(Number(answers[item.id] ?? 0), 0, 7);
    if (item.group === "stress") {
      stressRaw += item.reversed ? 4 - raw : raw;
    } else if (item.group === "satisfaction") {
      satisfactionRaw += raw;
    } else if (item.group === "meaning") {
      meaningRaw += item.reversed ? 8 - raw : raw;
    } else if (item.group === "affect") {
      if (item.positive) positiveAffect += raw;
      else negativeAffect += raw;
    }
  }

  const stressScore = Math.round(((40 - stressRaw) / 40) * 100);
  const satisfactionScore = Math.round(((satisfactionRaw - 5) / 30) * 100);
  const meaningScore = Math.round(((meaningRaw - 5) / 30) * 100);
  const positivePct = Math.round(((positiveAffect - 5) / 20) * 100);
  const negativePct = Math.round(((negativeAffect - 5) / 20) * 100);
  const emotionalBalance = Math.round((positivePct + (100 - negativePct)) / 2);
  const wellbeingIndex = Math.round(
    stressScore * 0.25 + satisfactionScore * 0.25 + meaningScore * 0.25 + emotionalBalance * 0.25
  );

  return {
    stressRaw,
    stressScore,
    satisfactionRaw,
    satisfactionScore,
    meaningRaw,
    meaningScore,
    positiveAffect,
    negativeAffect,
    emotionalBalance,
    wellbeingIndex,
  };
}
