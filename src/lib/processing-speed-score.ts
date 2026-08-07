export interface ProcessingSpeedInput {
  correct: number;
  total: number;
  avgResponseTime: number;
  rtSd: number;
}

export interface ProcessingSpeedScores {
  correct: number;
  total: number;
  accuracy: number;
  avgResponseTime: number;
  rtSd: number;
  speedScore: number;
  consistencyScore: number;
  score: number;
}

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

export function computeProcessingSpeedScores(input: ProcessingSpeedInput): ProcessingSpeedScores {
  const total = Math.max(1, input.total);
  const correct = clamp(Math.round(input.correct), 0, total);
  const accuracy = correct / total;
  const avgResponseTime = Math.max(0, Math.round(input.avgResponseTime));
  const rtSd = Math.max(0, Math.round(input.rtSd));
  const speedScore = Math.round(clamp(100 - (Math.max(0, avgResponseTime - 300) / 6), 0, 100));
  const cv = avgResponseTime > 0 ? rtSd / avgResponseTime : 1;
  const consistencyScore = Math.round(clamp(100 - (cv / 0.5) * 100, 0, 100));
  const score = Math.round(accuracy * 50 + speedScore * 0.3 + consistencyScore * 0.2);
  return {
    correct,
    total,
    accuracy,
    avgResponseTime,
    rtSd,
    speedScore,
    consistencyScore,
    score,
  };
}
