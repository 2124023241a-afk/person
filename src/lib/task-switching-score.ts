export interface TaskSwitchingInput {
  correct: number;
  total: number;
  avgResponseTime: number;
  switchTrials: number;
  repeatTrials: number;
  switchCorrect: number;
  repeatCorrect: number;
  switchCost: number;
}

export interface TaskSwitchingScores {
  correct: number;
  total: number;
  accuracy: number;
  avgResponseTime: number;
  switchTrials: number;
  repeatTrials: number;
  switchAccuracy: number;
  repeatAccuracy: number;
  switchCost: number;
  speedScore: number;
  efficiencyScore: number;
  score: number;
}

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

export function computeTaskSwitchingScores(input: TaskSwitchingInput): TaskSwitchingScores {
  const total = Math.max(1, input.total);
  const correct = clamp(Math.round(input.correct), 0, total);
  const accuracy = correct / total;
  const avgResponseTime = Math.max(0, Math.round(input.avgResponseTime));
  const switchTrials = clamp(Math.round(input.switchTrials), 0, total);
  const repeatTrials = Math.max(0, total - switchTrials);
  const switchCorrect = clamp(Math.round(input.switchCorrect), 0, switchTrials);
  const repeatCorrect = clamp(Math.round(input.repeatCorrect), 0, repeatTrials);
  const switchAccuracy = switchTrials > 0 ? switchCorrect / switchTrials : 0;
  const repeatAccuracy = repeatTrials > 0 ? repeatCorrect / repeatTrials : 0;
  const switchCost = Math.max(0, Math.round(input.switchCost));
  const speedScore = Math.round(clamp(100 - (Math.max(0, avgResponseTime - 400) / 7), 0, 100));
  const efficiencyScore = Math.round(clamp(100 - switchCost / 8, 0, 100));
  const score = Math.round(accuracy * 60 + speedScore * 0.2 + efficiencyScore * 0.2);
  return {
    correct,
    total,
    accuracy,
    avgResponseTime,
    switchTrials,
    repeatTrials,
    switchAccuracy,
    repeatAccuracy,
    switchCost,
    speedScore,
    efficiencyScore,
    score,
  };
}
