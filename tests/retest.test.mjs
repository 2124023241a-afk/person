import { test } from "node:test";
import assert from "node:assert/strict";

const { computeRetestStats, pearson } = await import("../src/lib/retest.ts");

test("retest: pearson correlates paired scores", () => {
  const r = pearson([1, 2, 3, 4, 5], [2, 4, 6, 8, 10]);
  assert.equal(r, 1);
  assert.equal(pearson([1, 2], [1, 2]), 1);
});

test("retest: five or more pairs produce a reliability estimate", () => {
  const histories = Array.from({ length: 5 }, (_, i) => [
    { createdAt: `2026-01-0${i + 1}T00:00:00.000Z`, scores: { openness: i + 1, extraversion: i + 2 } },
    { createdAt: `2026-02-0${i + 1}T00:00:00.000Z`, scores: { openness: i + 2, extraversion: i + 4 } },
  ]);
  const stats = computeRetestStats(histories);
  assert.equal(stats.pairs, 5);
  assert.equal(stats.reliability, 1);
});

test("retest: no valid pairs returns null reliability", () => {
  const stats = computeRetestStats([
    [{ createdAt: "2026-01-01", scores: { openness: 1 } }],
  ]);
  assert.deepEqual(stats, { pairs: 0, reliability: null });
});
