import test from "node:test";
import assert from "node:assert/strict";
import { averageDimensions, computeCognitiveScores, computeDigitSpanFromAttempts } from "../src/lib/scoring.ts";

test("averageDimensions: computes per-dimension averages rounded to 2 decimals", () => {
  const answers = [
    { dimension: "openness", score: 4 },
    { dimension: "openness", score: 5 },
    { dimension: "conscientiousness", score: 2 },
    { dimension: "conscientiousness", score: 2 },
  ];
  const result = averageDimensions(answers, ["openness", "conscientiousness", "extraversion"]);
  assert.equal(result.openness, 4.5);
  assert.equal(result.conscientiousness, 2);
  assert.equal(result.extraversion, 0);
});

test("averageDimensions: guards against division by zero for missing dimensions", () => {
  const result = averageDimensions([], ["openness"]);
  assert.equal(result.openness, 0);
});

test("averageDimensions: rounding behaves like the previous implementation", () => {
  // (1 + 2 + 2) / 3 = 1.666... -> 1.67
  const result = averageDimensions(
    [
      { dimension: "spatial", score: 1 },
      { dimension: "spatial", score: 2 },
      { dimension: "spatial", score: 2 },
    ],
    ["spatial"]
  );
  assert.equal(result.spatial, 1.67);
});

test("computeCognitiveScores: weights five objective subtests", () => {
  const s = {
    matrix: { score: 50, correct: 9, total: 18 },
    digitSpan: { span: 6, correct: 8, total: 12 },
    symbol: { score: 90, correct: 18, total: 20 },
    verbal: { score: 70, correct: 14, total: 20 },
    numerical: { score: 80, correct: 16, total: 20 },
  };
  const expectedPct = Math.round(50 * 0.25 + (6 / 9) * 100 * 0.2 + 90 * 0.15 + 70 * 0.2 + 80 * 0.2); // 69
  const { overallScore, iqEstimate } = computeCognitiveScores(s);
  assert.equal(overallScore, expectedPct);
  assert.equal(iqEstimate, Math.round(70 + (expectedPct / 100) * 70));
});

test("computeCognitiveScores: reasoning and memory outweigh speed", () => {
  const matrixHeavy = computeCognitiveScores({
    matrix: { score: 90, correct: 16, total: 18 },
    digitSpan: { span: 8, correct: 12, total: 14 },
    symbol: { score: 30, correct: 6, total: 20 },
    verbal: { score: 100, correct: 20, total: 20 },
    numerical: { score: 100, correct: 20, total: 20 },
  });
  const speedHeavy = computeCognitiveScores({
    matrix: { score: 30, correct: 5, total: 18 },
    digitSpan: { span: 3, correct: 6, total: 12 },
    symbol: { score: 95, correct: 19, total: 20 },
    verbal: { score: 100, correct: 20, total: 20 },
    numerical: { score: 100, correct: 20, total: 20 },
  });
  assert.ok(matrixHeavy.overallScore > speedHeavy.overallScore);
});

test("computeCognitiveScores: backward span improves the memory score", () => {
  const forwardOnly = computeCognitiveScores({
    matrix: { score: 100, correct: 18, total: 18 },
    digitSpan: { span: 6, correct: 8, total: 12 },
    symbol: { score: 100, correct: 20, total: 20 },
    verbal: { score: 100, correct: 20, total: 20 },
    numerical: { score: 100, correct: 20, total: 20 },
  });
  const withBackward = computeCognitiveScores({
    matrix: { score: 100, correct: 18, total: 18 },
    digitSpan: { span: 6, backwardSpan: 6, correct: 8, total: 12 },
    symbol: { score: 100, correct: 20, total: 20 },
    verbal: { score: 100, correct: 20, total: 20 },
    numerical: { score: 100, correct: 20, total: 20 },
  });
  assert.ok(withBackward.overallScore > forwardOnly.overallScore);
});

test("computeCognitiveScores: perfect score maps to IQ 140", () => {
  const { overallScore, iqEstimate } = computeCognitiveScores({
    matrix: { score: 100, correct: 18, total: 18 },
    digitSpan: { span: 9, correct: 18, total: 18 },
    symbol: { score: 100, correct: 20, total: 20 },
    verbal: { score: 100, correct: 20, total: 20 },
    numerical: { score: 100, correct: 20, total: 20 },
  });
  assert.equal(overallScore, 100);
  assert.equal(iqEstimate, 140);
});

test("computeCognitiveScores: empty subtests do not divide by zero", () => {
  const { overallScore, iqEstimate } = computeCognitiveScores({});
  assert.equal(overallScore, 0);
  assert.equal(iqEstimate, 70);
});

test("computeDigitSpanFromAttempts: derives spans and totals from raw attempts", () => {
  const result = computeDigitSpanFromAttempts([
    { length: 4, backward: false, correct: true },
    { length: 5, backward: false, correct: true },
    { length: 6, backward: false, correct: false },
    { length: 3, backward: true, correct: true },
    { length: 4, backward: true, correct: true },
    { length: 5, backward: true, correct: false },
  ]);
  assert.deepEqual(result, { span: 5, backwardSpan: 4, correct: 4, total: 6 });
});

test("computeDigitSpanFromAttempts: empty attempts return zero spans", () => {
  assert.deepEqual(computeDigitSpanFromAttempts([]), { span: 0, backwardSpan: 0, correct: 0, total: 0 });
});
