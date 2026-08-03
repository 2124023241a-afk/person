import test from "node:test";
import assert from "node:assert/strict";
import { averageDimensions } from "../src/lib/scoring.ts";
import { valueDimensions, valueQuestions } from "../src/lib/questions/values.ts";
import { getValuesBalance, getValuesInsights } from "../src/lib/values-report.ts";

test("values bank: 40 items cover 10 value types with 4 items each", () => {
  assert.equal(valueQuestions.length, 40);
  assert.equal(valueDimensions.length, 10);
  const ids = valueQuestions.map((q) => q.id);
  assert.equal(new Set(ids).size, ids.length);
  for (const d of valueDimensions) {
    assert.equal(valueQuestions.filter((q) => q.dimension === d.key).length, 4, d.key);
  }
});

test("values report: top values are sorted by score", () => {
  const scores = {
    selfDirection: 4.8,
    stimulation: 2.0,
    hedonism: 3.0,
    achievement: 4.0,
    power: 2.5,
    security: 3.5,
    conformity: 3.0,
    tradition: 2.5,
    benevolence: 4.2,
    universalism: 4.0,
  };
  const insights = getValuesInsights(scores, 3);
  assert.equal(insights.length, 3);
  assert.equal(insights[0].key, "selfDirection");
  assert.ok(insights[0].score >= insights[1].score);
  assert.ok(insights[1].score >= insights[2].score);
  assert.ok(insights.every((i) => i.actionsEn.length > 0 && i.actionsZh.length > 0));
});

test("values report: balance returns lowest priorities", () => {
  const scores = {
    selfDirection: 4.8,
    stimulation: 2.0,
    hedonism: 3.0,
    achievement: 4.0,
    power: 2.5,
    security: 3.5,
    conformity: 3.0,
    tradition: 2.5,
    benevolence: 4.2,
    universalism: 4.0,
  };
  const balance = getValuesBalance(scores, 2);
  assert.equal(balance.length, 2);
  assert.equal(balance[0].key, "stimulation");
});

test("values scoring: averageDimensions computes each value type", () => {
  const answers = [
    { dimension: "selfDirection", score: 4 },
    { dimension: "selfDirection", score: 5 },
    { dimension: "selfDirection", score: 3 },
    { dimension: "benevolence", score: 4 },
  ];
  const result = averageDimensions(answers, ["selfDirection", "benevolence"]);
  assert.equal(result.selfDirection, 4);
  assert.equal(result.benevolence, 4);
});
