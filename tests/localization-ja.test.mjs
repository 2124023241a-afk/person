import test from "node:test";
import assert from "node:assert/strict";
import { assessmentInfoJa } from "../src/lib/assessment-info-ja.ts";
import { assessmentInfoZh } from "../src/lib/assessment-info.ts";
import { recommendationDB } from "../src/lib/recommendations.ts";
import { recommendationsJa, recommendationTypeJa } from "../src/lib/recommendations-ja.ts";
import { valueDimensions } from "../src/lib/questions/values.ts";
import { eqDimensions } from "../src/lib/questions/eq.ts";
import { capabilityDimensions } from "../src/lib/questions/capability.ts";

test("ja assessment info: covers every assessment with complete authority fields", () => {
  const zhKeys = Object.keys(assessmentInfoZh);
  assert.deepEqual(Object.keys(assessmentInfoJa).sort(), zhKeys.sort());
  for (const key of zhKeys) {
    const info = assessmentInfoJa[key];
    assert.ok(info.framework.length > 10, key + " framework");
    assert.ok(info.items.length > 10, key + " items");
    assert.ok(info.scoring.length > 10, key + " scoring");
    assert.ok(info.validity.length > 20, key + " validity");
    assert.ok(info.limitations.length >= 3, key + " limitations");
    assert.ok(info.references.length >= 1, key + " references");
    assert.ok(info.disclaimer.includes("臨床"), key + " disclaimer");
  }
});

test("ja recommendations: every recommendation title has a translation and type label", () => {
  for (const rec of recommendationDB) {
    const ja = recommendationsJa[rec.title];
    assert.ok(ja, rec.title + " missing Japanese title");
    assert.ok(ja.title.length > 0, rec.title + " empty title");
    assert.ok(ja.description.length > 0, rec.title + " empty description");
  }
  for (const type of ["book", "course", "exercise", "career"]) {
    assert.ok(recommendationTypeJa[type].length > 0, type + " missing type label");
  }
});

test("ja dimensions: mainline dimension labels are complete", () => {
  for (const d of [...valueDimensions, ...eqDimensions, ...capabilityDimensions]) {
    assert.ok(d.labelJa.length > 0, d.key + " missing Japanese label");
  }
});
