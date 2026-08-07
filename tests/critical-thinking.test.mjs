import test from "node:test";
import assert from "node:assert/strict";
import { CRITICAL_THINKING_QUESTIONS } from "../src/lib/questions/critical-thinking.ts";
import { computeCriticalThinkingScores } from "../src/lib/critical-thinking-score.ts";

test("critical thinking bank: 12 items with 3 per subtest", () => {
  assert.equal(CRITICAL_THINKING_QUESTIONS.length, 12);
  const counts = {};
  for (const q of CRITICAL_THINKING_QUESTIONS) {
    counts[q.subtest] = (counts[q.subtest] || 0) + 1;
    assert.ok(q.options.length >= 2);
    assert.ok(q.correct >= 0 && q.correct < q.options.length);
    assert.ok(q.scenarioZh.length > 0 && q.scenarioJa.length > 0);
    assert.ok(q.statementZh.length > 0 && q.statementJa.length > 0);
    assert.ok(q.promptZh.length > 0 && q.promptJa.length > 0);
    assert.ok(q.optionsZh.length >= 2 && q.optionsJa.length >= 2);
  }
  assert.deepEqual(counts, { assumptions: 3, deductions: 3, inferences: 3, arguments: 3 });
});

test("critical thinking scoring: perfect answers score 100 everywhere", () => {
  const answers = CRITICAL_THINKING_QUESTIONS.map((q) => ({ questionId: q.id, option: q.correct }));
  const scores = computeCriticalThinkingScores(answers);
  assert.equal(scores.overallScore, 100);
  assert.equal(scores.assumptions, 100);
  assert.equal(scores.deductions, 100);
  assert.equal(scores.inferences, 100);
  assert.equal(scores.arguments, 100);
});

test("critical thinking scoring: all wrong answers produce zero", () => {
  const answers = CRITICAL_THINKING_QUESTIONS.map((q) => ({ questionId: q.id, option: q.correct === 0 ? 1 : 0 }));
  const scores = computeCriticalThinkingScores(answers);
  assert.equal(scores.overallScore, 0);
});

test("critical thinking scoring: one subtest wrong isolates the gap", () => {
  const answers = CRITICAL_THINKING_QUESTIONS.map((q) => ({
    questionId: q.id,
    option: q.subtest === "deductions" ? (q.correct === 0 ? 1 : 0) : q.correct,
  }));
  const scores = computeCriticalThinkingScores(answers);
  assert.equal(scores.assumptions, 100);
  assert.equal(scores.deductions, 0);
  assert.equal(scores.overallScore, 75);
});
