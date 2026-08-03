import test from "node:test";
import assert from "node:assert/strict";
import { averageDimensions } from "../src/lib/scoring.ts";
import { eqDimensions, eqQuestions } from "../src/lib/questions/eq.ts";
import { getEQGrowth, getEQInsights } from "../src/lib/eq-report.ts";

test("eq bank: 30 items cover 6 skills with 5 items each", () => {
  assert.equal(eqQuestions.length, 30);
  assert.equal(eqDimensions.length, 6);
  const ids = eqQuestions.map((q) => q.id);
  assert.equal(new Set(ids).size, ids.length);
  for (const d of eqDimensions) {
    assert.equal(eqQuestions.filter((q) => q.dimension === d.key).length, 5, d.key);
  }
});

test("eq report: top skills are sorted and carry actions", () => {
  const scores = {
    selfAwareness: 4.6,
    emotionRegulation: 3.2,
    empathy: 4.4,
    communication: 4.0,
    conflictResolution: 2.8,
    collaboration: 3.8,
  };
  const insights = getEQInsights(scores, 3);
  assert.equal(insights.length, 3);
  assert.equal(insights[0].key, "selfAwareness");
  assert.ok(insights.every((i) => i.actionsEn.length > 0 && i.actionsZh.length > 0));
  const growth = getEQGrowth(scores, 2);
  assert.equal(growth[0].key, "conflictResolution");
});

test("eq scoring: averageDimensions computes each skill", () => {
  const answers = [
    { dimension: "empathy", score: 4 },
    { dimension: "empathy", score: 5 },
    { dimension: "empathy", score: 3 },
    { dimension: "collaboration", score: 2 },
  ];
  const result = averageDimensions(answers, ["empathy", "collaboration"]);
  assert.equal(result.empathy, 4);
  assert.equal(result.collaboration, 2);
});
