import test from "node:test";
import assert from "node:assert/strict";
import { buildMBTIReport, computeMBTIScores, mbtiQuestions } from "../src/lib/mbti.ts";

test("mbti bank: 64 items with perfectly balanced poles across four pairs", () => {
  assert.equal(mbtiQuestions.length, 64);
  const byDim = new Map();
  const byPole = new Map();
  for (const q of mbtiQuestions) {
    byDim.set(q.dimension, (byDim.get(q.dimension) || 0) + 1);
    byPole.set(q.pole, (byPole.get(q.pole) || 0) + 1);
  }
  assert.equal(byDim.size, 4);
  for (const dim of ["EI", "SN", "TF", "JP"]) assert.equal(byDim.get(dim), 16);
  for (const pole of ["E", "I", "S", "N", "T", "F", "J", "P"]) assert.equal(byPole.get(pole), 8);
});

test("mbti scoring: extreme answers produce expected type", () => {
  const answers = mbtiQuestions.map((q, i) => {
    const score = ["E", "S", "T", "J"].includes(q.pole) ? 5 : 1;
    return { questionId: q.id, score };
  });
  const scores = computeMBTIScores(answers);
  assert.equal(scores.type, "ESTJ");
  assert.ok(scores.eScore > 4 && scores.iScore < 2);
  const report = buildMBTIReport(scores);
  assert.equal(report.type, "ESTJ");
  assert.equal(report.letters.length, 4);
  assert.ok(report.strengthsEn.length === 4 && report.strengthsZh.length === 4);
  assert.ok(report.careerHints.length > 0);
});

test("mbti scoring: balanced answers still return a valid type", () => {
  const answers = mbtiQuestions.map((q) => ({ questionId: q.id, score: 3 }));
  const scores = computeMBTIScores(answers);
  assert.match(scores.type, /^[EI][SN][TF][JP]$/);
  const report = buildMBTIReport(scores);
  assert.ok(report.summaryEn.length > 10 && report.summaryZh.length > 10);
});
