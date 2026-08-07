import test from "node:test";
import assert from "node:assert/strict";
import { BIG_FIVE_INFO, MI_INFO, COGNITIVE_INFO, VALUES_INFO, EQ_INFO, CAPABILITY_INFO, FINANCIAL_INFO } from "../src/lib/assessment-info.ts";

test("assessment info: every assessment carries authority fields", () => {
  for (const info of [BIG_FIVE_INFO, MI_INFO, COGNITIVE_INFO, VALUES_INFO, EQ_INFO, CAPABILITY_INFO, FINANCIAL_INFO]) {
    assert.ok(info.framework.length > 10, info.key + " framework");
    assert.ok(info.items.length > 10, info.key + " items");
    assert.ok(info.scoring.length > 10, info.key + " scoring");
    assert.ok(info.validity.length > 20, info.key + " validity");
    assert.ok(info.limitations.length >= 3, info.key + " limitations");
    assert.ok(info.references.length >= 2, info.key + " references");
    assert.ok(info.disclaimer.includes("not clinical"), info.key + " disclaimer");
  }
});

test("assessment info: keys are unique and names are non-empty", () => {
  const keys = [BIG_FIVE_INFO.key, MI_INFO.key, COGNITIVE_INFO.key, VALUES_INFO.key, EQ_INFO.key, CAPABILITY_INFO.key, FINANCIAL_INFO.key];
  assert.equal(new Set(keys).size, 7);
  for (const info of [BIG_FIVE_INFO, MI_INFO, COGNITIVE_INFO, VALUES_INFO, EQ_INFO, CAPABILITY_INFO, FINANCIAL_INFO]) {
    assert.ok(info.name.length > 0);
  }
});
