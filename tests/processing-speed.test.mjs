import { test } from "node:test";
import assert from "node:assert/strict";

const { computeProcessingSpeedScores } = await import("../src/lib/processing-speed-score.ts");

test("processing speed: fast, accurate, stable performance scores high", () => {
  const scores = computeProcessingSpeedScores({
    correct: 23,
    total: 24,
    avgResponseTime: 520,
    rtSd: 70,
  });
  assert.ok(scores.score > 80);
  assert.ok(scores.speedScore > 60);
  assert.ok(scores.consistencyScore > 70);
  assert.equal(scores.accuracy, 23 / 24);
});

test("processing speed: slow, variable performance scores low", () => {
  const scores = computeProcessingSpeedScores({
    correct: 12,
    total: 24,
    avgResponseTime: 1400,
    rtSd: 600,
  });
  assert.ok(scores.score < 55);
  assert.ok(scores.consistencyScore < 30);
});

test("processing speed: inputs are clamped to valid ranges", () => {
  const scores = computeProcessingSpeedScores({
    correct: 999,
    total: 24,
    avgResponseTime: -50,
    rtSd: -10,
  });
  assert.equal(scores.correct, 24);
  assert.equal(scores.avgResponseTime, 0);
  assert.equal(scores.rtSd, 0);
});
