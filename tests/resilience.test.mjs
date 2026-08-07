import test from "node:test";
import assert from "node:assert/strict";
import { RESILIENCE_INFO } from "../src/lib/assessment-info.ts";
import { resilienceDimensions, resilienceQuestions } from "../src/lib/questions/resilience.ts";
import { getResilienceGrowth, getResilienceInsights } from "../src/lib/resilience-report.ts";

const DIMS = resilienceDimensions.map((d) => d.key);

test("resilience bank: 30 items cover 4 dimensions with 7 scored items each plus attention checks", () => {
  assert.equal(resilienceQuestions.length, 30);
  const attention = resilienceQuestions.filter((q) => q.attentionCheck);
  assert.equal(attention.length, 2);
  assert.ok(attention.every((q) => q.expectedScore !== undefined));

  const scored = resilienceQuestions.filter((q) => !q.attentionCheck);
  assert.equal(scored.length, 28);
  for (const dim of DIMS) {
    assert.equal(scored.filter((q) => q.dimension === dim).length, 7, dim);
  }
  assert.ok(scored.some((q) => q.reversed), "each dimension should include reverse-scored items");
  for (const dim of DIMS) {
    assert.ok(scored.filter((q) => q.dimension === dim).some((q) => q.reversed), dim);
  }
});

test("resilience report: insights and growth are sorted with concrete actions", () => {
  const scores = { growthMindset: 4.5, learningAgility: 3, resilience: 2.5, perseverance: 4 };
  const insights = getResilienceInsights(scores, 3);
  const growth = getResilienceGrowth(scores, 2);

  assert.equal(insights[0].key, "growthMindset");
  assert.equal(growth[0].key, "resilience");
  for (const item of [...insights, ...growth]) {
    assert.ok(item.actionsEn.length >= 3);
    assert.ok(item.actionsZh.length >= 3);
  }
});

test("resilience info: authority fields are complete", () => {
  assert.ok(RESILIENCE_INFO.framework.length > 20);
  assert.ok(RESILIENCE_INFO.items.includes("30"));
  assert.ok(RESILIENCE_INFO.limitations.length >= 3);
  assert.ok(RESILIENCE_INFO.references.length >= 3);
  assert.ok(RESILIENCE_INFO.disclaimer.includes("not clinical"));
});
