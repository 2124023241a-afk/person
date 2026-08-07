import { test } from "node:test";
import assert from "node:assert/strict";

const { computeNBackScores } = await import("../src/lib/nback-score.ts");
const { computeProcessingSpeedScores } = await import("../src/lib/processing-speed-score.ts");
const { computeTaskSwitchingScores } = await import("../src/lib/task-switching-score.ts");

test("objective scoring: n-back improves with accuracy and d-prime", () => {
  const low = computeNBackScores({ correct: 12, total: 24, hits: 3, signals: 6, falseAlarms: 9, noises: 18, avgResponseTime: 900 });
  const high = computeNBackScores({ correct: 23, total: 24, hits: 6, signals: 6, falseAlarms: 0, noises: 18, avgResponseTime: 500 });
  assert.ok(high.score > low.score);
  assert.ok(high.dPrime > low.dPrime);
});

test("objective scoring: processing speed rewards speed and consistency", () => {
  const slow = computeProcessingSpeedScores({ correct: 20, total: 24, avgResponseTime: 1600, rtSd: 500 });
  const fast = computeProcessingSpeedScores({ correct: 22, total: 24, avgResponseTime: 480, rtSd: 60 });
  assert.ok(fast.score > slow.score);
  assert.ok(fast.speedScore > slow.speedScore);
  assert.ok(fast.consistencyScore > slow.consistencyScore);
});

test("objective scoring: task switching rewards accuracy and low switch cost", () => {
  const poor = computeTaskSwitchingScores({ correct: 22, total: 40, avgResponseTime: 1500, switchTrials: 16, repeatTrials: 24, switchCorrect: 5, repeatCorrect: 17, switchCost: 900 });
  const good = computeTaskSwitchingScores({ correct: 37, total: 40, avgResponseTime: 620, switchTrials: 16, repeatTrials: 24, switchCorrect: 14, repeatCorrect: 23, switchCost: 60 });
  assert.ok(good.score > poor.score);
  assert.ok(good.efficiencyScore > poor.efficiencyScore);
});

test("objective scoring: all functions stay within 0-100 bounds", () => {
  for (const scores of [
    computeNBackScores({ correct: 99, total: 24, hits: 99, signals: 1, falseAlarms: 99, noises: 1, avgResponseTime: -10 }),
    computeProcessingSpeedScores({ correct: 99, total: 24, avgResponseTime: -10, rtSd: -10 }),
    computeTaskSwitchingScores({ correct: 99, total: 40, avgResponseTime: -10, switchTrials: 99, repeatTrials: 1, switchCorrect: 99, repeatCorrect: 1, switchCost: -10 }),
  ]) {
    assert.ok(scores.score >= 0 && scores.score <= 100);
  }
});
