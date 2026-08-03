import test from "node:test";
import assert from "node:assert/strict";
import { avgPct, summarizeScore } from "../src/lib/overview.ts";

test("overview: summarizeScore computes score, trend, and level", () => {
  assert.deepEqual(summarizeScore(84, 76), { score: 84, trend: 8, level: "high" });
  assert.deepEqual(summarizeScore(52, 60), { score: 52, trend: -8, level: "medium" });
  assert.deepEqual(summarizeScore(30, null), { score: 30, trend: null, level: "low" });
});

test("overview: avgPct converts 1-5 averages to 0-100", () => {
  assert.equal(avgPct([4, 5]), 90);
  assert.equal(avgPct([3, 3, 3]), 60);
  assert.equal(avgPct([]), 0);
});
