import test from "node:test";
import assert from "node:assert/strict";
import { capabilityDimensions, capabilityQuestions } from "../src/lib/questions/capability.ts";
import { getCapabilityGrowth, getCapabilityStrengths } from "../src/lib/capability-report.ts";

test("capability bank: 33 items cover 11 capabilities with 3 items each", () => {
  assert.equal(capabilityQuestions.length, 33);
  assert.equal(capabilityDimensions.length, 11);
  const ids = capabilityQuestions.map((q) => q.id);
  assert.equal(new Set(ids).size, ids.length);
  for (const d of capabilityDimensions) {
    assert.equal(capabilityQuestions.filter((q) => q.dimension === d.key).length, 3, d.key);
  }
});

test("capability report: strengths and growth are sorted", () => {
  const scores = {
    strength: 4.8,
    endurance: 3.0,
    flexibility: 2.2,
    coordination: 4.0,
    vocabulary: 3.4,
    expression: 4.4,
    comprehension: 3.8,
    planning: 4.2,
    focus: 2.8,
    collaboration: 3.6,
    adaptability: 3.0,
  };
  const strengths = getCapabilityStrengths(scores, 3);
  assert.equal(strengths[0].key, "strength");
  assert.ok(strengths.every((s) => s.actionsEn.length > 0));
  const growth = getCapabilityGrowth(scores, 2);
  assert.equal(growth[0].key, "flexibility");
});
