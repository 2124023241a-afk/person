import { test } from "node:test";
import assert from "node:assert/strict";

const { buildHistoryBody, buildLatestBody, pickFields, qualityValue } = await import("../src/lib/route-shaping.ts");

test("route shaping: history body applies normalization, limit, and hasMore", () => {
  const rows = [
    { id: "a", score: 3, createdAt: "2026-01-01" },
    { id: "b", score: 4, createdAt: "2026-01-02" },
  ];
  const body = buildHistoryBody(rows, {
    fields: ["id", { key: "score", normalize: (v) => Number(v) * 10 }, "createdAt"],
    limit: 1,
  });
  assert.deepEqual(body, {
    assessments: [{ id: "a", score: 30, createdAt: "2026-01-01" }],
    count: 2,
    hasMore: true,
  });
});

test("route shaping: history body supports items/total shape", () => {
  const body = buildHistoryBody([{ id: "x" }], {
    fields: ["id"],
    responseKey: "items",
    countKey: "total",
  });
  assert.deepEqual(body, { items: [{ id: "x" }], total: 1 });
  assert.equal(body.hasMore, undefined);
});

test("route shaping: latest body shapes current and previous with quality", () => {
  const current = { id: "1", openness: 3.5, quality: { warnings: ["low variance"] } };
  const previous = { id: "2", openness: 3.2, quality: null };
  const { body } = buildLatestBody(current, previous, 2, {
    fields: ["id", "openness", "createdAt"],
    quality: "full",
    recordQuality: "warnings",
  });
  assert.equal(body.current.id, "1");
  assert.equal(body.current.quality.length, 1);
  assert.equal(body.previous.id, "2");
  assert.equal(body.quality.warnings.length, 1);
  assert.equal(body.totalAssessments, 2);
});

test("route shaping: emptyOnMissing returns an empty payload instead of missing", () => {
  const { body, missing } = buildLatestBody(null, null, 0, {
    fields: ["id"],
    emptyOnMissing: true,
    quality: "full",
  });
  assert.equal(missing, true);
  assert.equal(body.current, null);
  assert.equal(body.quality, null);
});

test("route shaping: pickFields and qualityValue stay deterministic", () => {
  assert.deepEqual(pickFields({ a: 1, b: 2 }, ["a", "b"]), { a: 1, b: 2 });
  assert.equal(qualityValue({ quality: { warnings: ["x"] } }, "warnings").length, 1);
  assert.equal(qualityValue({}, "full"), null);
});
