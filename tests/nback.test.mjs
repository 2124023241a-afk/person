import { test } from "node:test";
import assert from "node:assert/strict";

const { computeNBackScores } = await import("../src/lib/nback-score.ts");

test("n-back: strong performance produces a high score and positive d-prime", () => {
  const scores = computeNBackScores({
    correct: 22,
    total: 24,
    hits: 6,
    signals: 6,
    falseAlarms: 0,
    noises: 18,
    avgResponseTime: 500,
  });
  assert.ok(scores.score > 70);
  assert.ok(scores.dPrime > 2);
  assert.equal(scores.accuracy, 22 / 24);
});

test("n-back: chance-level performance scores low", () => {
  const scores = computeNBackScores({
    correct: 12,
    total: 24,
    hits: 3,
    signals: 6,
    falseAlarms: 9,
    noises: 18,
    avgResponseTime: 1200,
  });
  assert.ok(scores.score < 60);
});
