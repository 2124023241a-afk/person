import test from "node:test";
import assert from "node:assert/strict";
import { computeSjtScores } from "../src/lib/sjt-score.ts";
import { SJT_SCENARIOS } from "../src/lib/questions/sjt.ts";

test("sjt: all best answers produce perfect scores", () => {
  const answers = SJT_SCENARIOS.map((s) => ({ scenarioId: s.id, option: s.best }));
  const scores = computeSjtScores(answers);
  assert.equal(scores.overallScore, 100);
  for (const key of Object.keys(scores.domainScores)) {
    assert.equal(scores.domainScores[key], 100, key);
  }
});

test("sjt: mixed answers keep domain scores independent", () => {
  const answers = SJT_SCENARIOS.map((s) => ({
    scenarioId: s.id,
    option: (s.best + 1) % s.options.length,
  }));
  const scores = computeSjtScores(answers);
  assert.equal(scores.overallScore, 0);
  assert.ok(Object.values(scores.domainScores).every((v) => v === 0));
});

test("sjt: strengths and gaps are bounded", () => {
  const answers = SJT_SCENARIOS.map((s, i) => ({
    scenarioId: s.id,
    option: i % 2 === 0 ? s.best : (s.best + 1) % s.options.length,
  }));
  const scores = computeSjtScores(answers);
  assert.ok(scores.strengths.length <= 2);
  assert.ok(scores.gaps.length <= 2);
});
