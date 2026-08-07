import { RISK_DOMAINS, RISK_ITEMS } from "./questions/risk.ts";

export interface RiskScores {
  financialScore: number;
  healthScore: number;
  recreationalScore: number;
  socialScore: number;
  ethicalScore: number;
  overallScore: number;
}

function clamp(v: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, v));
}

export function computeRiskScores(answers: Record<number, number>): RiskScores {
  const buckets: Record<string, number[]> = {};
  for (const d of RISK_DOMAINS) buckets[d.key] = [];
  for (const item of RISK_ITEMS) {
    const value = clamp(Number(answers[item.id] ?? 3), 1, 5);
    buckets[item.domain].push(value);
  }
  const pct = (values: number[]) => Math.round((values.reduce((a, b) => a + b, 0) / Math.max(1, values.length)) * 20);
  const scores = {
    financialScore: pct(buckets.financial),
    healthScore: pct(buckets.health),
    recreationalScore: pct(buckets.recreational),
    socialScore: pct(buckets.social),
    ethicalScore: pct(buckets.ethical),
  };
  const overallScore = Math.round(Object.values(scores).reduce((a, b) => a + b, 0) / 5);
  return { ...scores, overallScore };
}
