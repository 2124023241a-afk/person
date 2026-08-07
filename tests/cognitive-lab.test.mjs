import test from "node:test";
import assert from "node:assert/strict";
import { computeCognitiveLabScores } from "../src/lib/cognitive-lab-score.ts";

test("cognitive lab: strong results produce high scores", () => {
  const s = computeCognitiveLabScores({
    stroopCorrect: 12,
    stroopTotal: 12,
    stroopAvgMs: 500,
    sartCommission: 0,
    sartOmission: 0,
    sartTotal: 24,
    sartAvgMs: 400,
    reasoningCorrect: 6,
    reasoningTotal: 6,
    reasoningTime: 20000,
  });
  assert.ok(s.stroopScore >= 80, `stroop ${s.stroopScore}`);
  assert.ok(s.sartScore >= 80, `sart ${s.sartScore}`);
  assert.ok(s.reasoningScore >= 90, `reason ${s.reasoningScore}`);
  assert.ok(s.overallScore >= 85, `overall ${s.overallScore}`);
});

test("cognitive lab: many SART errors lower the score", () => {
  const s = computeCognitiveLabScores({
    stroopCorrect: 8,
    stroopTotal: 12,
    stroopAvgMs: 900,
    sartCommission: 6,
    sartOmission: 5,
    sartTotal: 24,
    sartAvgMs: 500,
    reasoningCorrect: 3,
    reasoningTotal: 6,
    reasoningTime: 50000,
  });
  assert.ok(s.sartScore < 50, `sart ${s.sartScore}`);
  assert.ok(s.overallScore < s.stroopScore || s.overallScore < 70);
});
