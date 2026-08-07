import { test } from "node:test";
import assert from "node:assert/strict";

const { computeTaskSwitchingScores } = await import("../src/lib/task-switching-score.ts");

test("task switching: accurate with low switch cost scores high", () => {
  const scores = computeTaskSwitchingScores({
    correct: 37,
    total: 40,
    avgResponseTime: 620,
    switchTrials: 16,
    repeatTrials: 24,
    switchCorrect: 14,
    repeatCorrect: 23,
    switchCost: 80,
  });
  assert.ok(scores.score > 80);
  assert.ok(scores.efficiencyScore > 80);
  assert.ok(scores.switchAccuracy > scores.repeatAccuracy - 0.2);
});

test("task switching: inaccurate with large switch cost scores low", () => {
  const scores = computeTaskSwitchingScores({
    correct: 20,
    total: 40,
    avgResponseTime: 1500,
    switchTrials: 16,
    repeatTrials: 24,
    switchCorrect: 5,
    repeatCorrect: 15,
    switchCost: 900,
  });
  assert.ok(scores.score < 55);
  assert.equal(scores.switchCost, 900);
});

test("task switching: counts are consistent with total", () => {
  const scores = computeTaskSwitchingScores({
    correct: 30,
    total: 40,
    avgResponseTime: 800,
    switchTrials: 18,
    repeatTrials: 22,
    switchCorrect: 8,
    repeatCorrect: 22,
    switchCost: 120,
  });
  assert.equal(scores.switchTrials + scores.repeatTrials, 40);
});
