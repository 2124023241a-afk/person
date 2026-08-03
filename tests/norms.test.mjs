import test from "node:test";
import assert from "node:assert/strict";
import { toPercentile, checkResponseQuality } from "../src/lib/norms.ts";

test("toPercentile: mean score maps to ~50", () => {
  const p = toPercentile(3.0);
  assert.ok(p >= 48 && p <= 52, `expected ~50, got ${p}`);
});

test("toPercentile: high score maps to a high percentile", () => {
  assert.ok(toPercentile(4.5) > 95);
});

test("toPercentile: low score maps to a low percentile", () => {
  assert.ok(toPercentile(1.5) < 5);
});

test("toPercentile: extreme scores stay within bounds", () => {
  assert.ok(toPercentile(-3) >= 0 && toPercentile(-3) <= 1);
  assert.ok(toPercentile(10) >= 99);
});

test("checkResponseQuality: uniform answers are flagged as unreliable", () => {
  const answers = Array.from({ length: 50 }, () => ({ dimension: "openness", score: 3 }));
  const q = checkResponseQuality(answers, ["openness"]);
  assert.equal(q.valid, false);
  assert.ok(q.warnings.length > 0);
  assert.deepEqual(q.lowVarianceDimensions, ["openness"]);
});

test("checkResponseQuality: limited range of scores is flagged", () => {
  const answers = [
    ...Array.from({ length: 25 }, () => ({ dimension: "openness", score: 2 })),
    ...Array.from({ length: 25 }, () => ({ dimension: "openness", score: 4 })),
  ];
  const q = checkResponseQuality(answers, ["openness"]);
  assert.equal(q.valid, false);
  assert.ok(q.warnings.some((w) => /limited range/i.test(w)));
});

test("checkResponseQuality: varied responses pass", () => {
  const scores = [1, 2, 3, 4, 5, 1, 2, 3, 4, 5, 2, 3, 4, 5, 1, 3, 4, 5, 1, 2, 1, 2, 3, 4, 5, 2, 3, 4, 5, 1];
  const answers = scores.map((score) => ({ dimension: "extraversion", score }));
  const q = checkResponseQuality(answers, ["extraversion"]);
  assert.equal(q.valid, true);
  assert.equal(q.warnings.length, 0);
});

test("checkResponseQuality: failed attention checks are flagged", () => {
  const answers = [
    ...Array.from({ length: 10 }, () => ({ dimension: "openness", score: 3 })),
    { dimension: "extraversion", score: 5, rawScore: 5, reversed: false, attentionCheck: true, expectedScore: 2 },
  ];
  const q = checkResponseQuality(answers, ["openness", "extraversion"]);
  assert.equal(q.attentionChecksFailed, 1);
  assert.ok(q.warnings.some((w) => /attention check/i.test(w)));
});

test("checkResponseQuality: passing attention checks produce no warning", () => {
  const answers = [
    ...Array.from({ length: 10 }, () => ({ dimension: "openness", score: 3 })),
    { dimension: "extraversion", score: 2, rawScore: 2, reversed: false, attentionCheck: true, expectedScore: 2 },
  ];
  const q = checkResponseQuality(answers, ["openness", "extraversion"]);
  assert.equal(q.attentionChecksFailed, 0);
  assert.ok(!q.warnings.some((w) => /attention check/i.test(w)));
});

test("checkResponseQuality: contradictory reverse-scored answers are flagged", () => {
  // User agrees (raw 5) with both normal and reversed items in a dimension.
  const answers = [
    { dimension: "conscientiousness", score: 5, rawScore: 5, reversed: false },
    { dimension: "conscientiousness", score: 5, rawScore: 5, reversed: false },
    { dimension: "conscientiousness", score: 5, rawScore: 5, reversed: false },
    { dimension: "conscientiousness", score: 1, rawScore: 5, reversed: true },
    { dimension: "conscientiousness", score: 1, rawScore: 5, reversed: true },
  ];
  const q = checkResponseQuality(answers, ["conscientiousness"]);
  assert.ok(q.contradictoryDimensions.includes("conscientiousness"));
  assert.ok(q.warnings.some((w) => /contradictory/i.test(w)));
});

test("checkResponseQuality: internally consistent reverse-scored answers pass", () => {
  const answers = [
    { dimension: "conscientiousness", score: 4, rawScore: 4, reversed: false },
    { dimension: "conscientiousness", score: 3, rawScore: 3, reversed: false },
    { dimension: "conscientiousness", score: 4, rawScore: 4, reversed: false },
    { dimension: "conscientiousness", score: 4, rawScore: 2, reversed: true },
    { dimension: "conscientiousness", score: 3, rawScore: 3, reversed: true },
    { dimension: "conscientiousness", score: 4, rawScore: 2, reversed: true },
  ];
  const q = checkResponseQuality(answers, ["conscientiousness"]);
  assert.equal(q.contradictoryDimensions.length, 0);
  assert.ok(!q.warnings.some((w) => /contradictory/i.test(w)));
});
