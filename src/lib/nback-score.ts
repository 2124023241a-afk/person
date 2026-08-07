export interface NBackInput {
  correct: number;
  total: number;
  hits: number;
  signals: number;
  falseAlarms: number;
  noises: number;
  avgResponseTime: number;
}

export interface NBackScores {
  correct: number;
  total: number;
  accuracy: number;
  hitRate: number;
  falseAlarmRate: number;
  dPrime: number;
  avgResponseTime: number;
  score: number;
}

function z(p: number): number {
  const clamped = Math.min(0.99, Math.max(0.01, p));
  if (clamped < 0.5) return -z(1 - clamped);
  const t = Math.sqrt(-2 * Math.log(1 - clamped));
  const c0 = 2.515517;
  const c1 = 0.802853;
  const c2 = 0.010328;
  const d1 = 1.432788;
  const d2 = 0.189269;
  const d3 = 0.001308;
  return t - (c0 + c1 * t + c2 * t * t) / (1 + d1 * t + d2 * t * t + d3 * t * t * t);
}

export function computeNBackScores(input: NBackInput): NBackScores {
  const total = Math.max(1, input.total);
  const correct = Math.min(total, Math.max(0, Math.round(input.correct)));
  const accuracy = total > 0 ? correct / total : 0;
  const hitRate = input.signals > 0 ? Math.min(1, Math.max(0, input.hits / input.signals)) : 0;
  const falseAlarmRate = input.noises > 0 ? Math.min(1, Math.max(0, input.falseAlarms / input.noises)) : 0;
  const dPrime = z(hitRate) - z(falseAlarmRate);
  const rtMs = Math.max(0, Math.round(input.avgResponseTime));
  const rtBonus = rtMs > 0 ? Math.max(0, 20 - Math.round((rtMs - 400) / 80)) : 10;
  const dPrimeScore = Math.max(0, Math.min(100, Math.round(dPrime * 25 + 50)));
  const score = Math.round(accuracy * 55 + dPrimeScore * 0.25 + rtBonus);
  return {
    correct,
    total,
    accuracy,
    hitRate,
    falseAlarmRate,
    dPrime,
    avgResponseTime: rtMs,
    score,
  };
}
