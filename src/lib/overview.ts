export interface ScoreSummary {
  score: number;
  trend: number | null;
  level: "high" | "medium" | "low";
}

export function summarizeScore(current: number, previous: number | null): ScoreSummary {
  const score = Math.round(current);
  const trend = previous === null || previous === undefined ? null : Math.round(current - previous);
  const level: ScoreSummary["level"] = score >= 70 ? "high" : score >= 45 ? "medium" : "low";
  return { score, trend, level };
}

export function avgPct(values: number[]): number {
  if (values.length === 0) return 0;
  return values.reduce((sum, v) => sum + (Number.isFinite(v) ? v : 0), 0) / values.length * 20;
}
