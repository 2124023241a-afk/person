import test from "node:test";
import assert from "node:assert/strict";
import { assessmentInfoZh } from "../src/lib/assessment-info.ts";

test("assessment info: every assessment carries authority fields", () => {
  const entries = Object.values(assessmentInfoZh);
  assert.ok(entries.length >= 26, "all assessment info entries are present");
  for (const info of entries) {
    assert.ok(info.framework.length > 10, info.key + " framework");
    assert.ok(info.items.length > 10, info.key + " items");
    assert.ok(info.scoring.length > 10, info.key + " scoring");
    assert.ok(info.validity.length > 20, info.key + " validity");
    assert.ok(info.limitations.length >= 3, info.key + " limitations");
    assert.ok(info.references.length >= 1, info.key + " references");
    assert.ok(info.disclaimer.includes("临床"), info.key + " disclaimer");
  }
});

test("assessment info: keys are unique and names are non-empty", () => {
  const keys = Object.keys(assessmentInfoZh);
  assert.equal(new Set(keys).size, keys.length);
  for (const info of Object.values(assessmentInfoZh)) {
    assert.ok(info.name.length > 0);
  }
});
