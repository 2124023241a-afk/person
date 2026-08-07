import test from "node:test";
import assert from "node:assert/strict";
import { computeDecisionScores } from "../src/lib/decision-score.ts";
import { DECISION_QUESTIONS } from "../src/lib/questions/decision.ts";

test("decision: perfect answers with high confidence score perfectly", () => {
  const answers = DECISION_QUESTIONS.map((q) => ({ questionId: q.id, option: q.correct, confidence: 100 }));
  const s = computeDecisionScores(answers, 7, 7);
  assert.equal(s.accuracy, 100);
  assert.equal(s.calibrationScore, 100);
  assert.equal(s.overconfidence, 0);
  assert.equal(s.timePreferenceScore, 100);
  assert.equal(s.decisionIndex, 100);
});

test("decision: wrong high-confidence answers create overconfidence", () => {
  const answers = DECISION_QUESTIONS.map((q, i) => ({
    questionId: q.id,
    option: i % 2 === 0 ? q.correct : (q.correct + 1) % q.options.length,
    confidence: 100,
  }));
  const s = computeDecisionScores(answers, 3, 7);
  assert.ok(s.accuracy < 100);
  assert.ok(s.overconfidence > 0);
  assert.ok(s.calibrationScore < 100);
  assert.ok(s.timePreferenceScore < 100);
});

test("decision: confidence is clamped to the 50-100 range", () => {
  const answers = DECISION_QUESTIONS.map((q) => ({ questionId: q.id, option: q.correct, confidence: 1000 }));
  const s = computeDecisionScores(answers, 0, 7);
  assert.ok(s.avgConfidence <= 100);
});
