export interface CognitiveLabResults {
  stroopCorrect: number;
  stroopTotal: number;
  stroopAvgMs: number;
  sartCommission: number;
  sartOmission: number;
  sartTotal: number;
  sartAvgMs: number;
  reasoningCorrect: number;
  reasoningTotal: number;
  reasoningTime: number;
}

export interface CognitiveLabScores {
  stroopAccuracy: number;
  stroopScore: number;
  sartCommission: number;
  sartOmission: number;
  sartScore: number;
  reasoningAccuracy: number;
  reasoningScore: number;
  overallScore: number;
}

function round(v: number): number {
  return Math.round(Math.max(0, Math.min(100, v)));
}

export function computeCognitiveLabScores(r: CognitiveLabResults): CognitiveLabScores {
  const stroopAccuracy = r.stroopTotal > 0 ? (r.stroopCorrect / r.stroopTotal) * 100 : 0;
  const stroopSpeed = Math.max(0, 100 - Math.max(0, (r.stroopAvgMs - 400)) / 20);
  const stroopScore = round(stroopAccuracy * 0.7 + stroopSpeed * 0.3);

  const sartAccuracy = r.sartTotal > 0 ? Math.max(0, 100 - r.sartCommission * 18 - r.sartOmission * 10) : 0;
  const sartSpeed = Math.max(0, 100 - Math.max(0, (r.sartAvgMs - 300)) / 10);
  const sartScore = round(sartAccuracy * 0.7 + sartSpeed * 0.3);

  const reasoningAccuracy = r.reasoningTotal > 0 ? (r.reasoningCorrect / r.reasoningTotal) * 100 : 0;
  const reasoningScore = round(reasoningAccuracy * 0.85 + Math.max(0, 100 - Math.max(0, r.reasoningTime - 30000) / 500) * 0.15);

  return {
    stroopAccuracy: Math.round(stroopAccuracy),
    stroopScore,
    sartCommission: r.sartCommission,
    sartOmission: r.sartOmission,
    sartScore,
    reasoningAccuracy: Math.round(reasoningAccuracy),
    reasoningScore,
    overallScore: round(stroopScore * 0.35 + sartScore * 0.35 + reasoningScore * 0.3),
  };
}
