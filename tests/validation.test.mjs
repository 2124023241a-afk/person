import { test } from "node:test";
import assert from "node:assert/strict";

process.env.DB_PATH = ":memory:";

const { db } = await import("../src/lib/db.ts");
const { VALIDATION_CATALOG, buildValidationItems } = await import("../src/lib/validation.ts");
const { getValidationSnapshot, clearValidationSnapshotCache } = await import("../src/lib/validation-stats.ts");

test("validation: catalog covers every assessment with a sample target", () => {
  assert.ok(VALIDATION_CATALOG.length >= 19);
  const keys = new Set(VALIDATION_CATALOG.map((item) => item.key));
  assert.equal(keys.size, VALIDATION_CATALOG.length);
  for (const item of VALIDATION_CATALOG) {
    assert.ok(item.sampleTarget > 0, item.key + " sample target");
    assert.ok(["draft", "needs_data", "reviewed", "expert_reviewed"].includes(item.status));
  }
});

test("validation: buildValidationItems merges samples and review rows", () => {
  const saved = db.validation.upsert({
    assessmentKey: "big-five",
    status: "reviewed",
    reliability: 0.78,
    sampleSize: 120,
    retestReliability: 0.72,
    retestPairs: 34,
    sampleComposition: "adults 18-40",
    reviewer: "Expert A",
    notes: "Retest reliability collected.",
  });
  const items = buildValidationItems({ "big-five": 120 }, [saved]);
  const bigFive = items.find((item) => item.key === "big-five");
  assert.ok(bigFive);
  assert.equal(bigFive.status, "reviewed");
  assert.equal(bigFive.sampleSize, 120);
  assert.equal(bigFive.retest?.pairs, 34);
  assert.equal(bigFive.retest?.reliability, 0.72);
  assert.equal(bigFive.review?.reviewer, "Expert A");
  assert.equal(db.validation.findByKey("big-five")?.reliability, 0.78);
});

test("validation: stats snapshot is cached and can be refreshed", () => {
  clearValidationSnapshotCache();
  const first = getValidationSnapshot();
  const second = getValidationSnapshot();
  assert.equal(first, second);
  clearValidationSnapshotCache();
  const third = getValidationSnapshot();
  assert.notEqual(first, third);
});
