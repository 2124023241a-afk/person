import test from "node:test";
import assert from "node:assert/strict";
import { computeInterpersonalScores } from "../src/lib/interpersonal-score.ts";
import { INTERPERSONAL_ITEMS } from "../src/lib/questions/interpersonal.ts";

test("interpersonal: high empathy answers produce a strong empathy balance", () => {
  const answers = {};
  for (const item of INTERPERSONAL_ITEMS) answers[item.id] = 5;
  const s = computeInterpersonalScores(answers);
  assert.ok(s.empathyPerspectiveTaking >= 70);
  assert.ok(s.empathyEmpathicConcern >= 70);
  assert.ok(s.empathyBalance >= 65);
});

test("interpersonal: dominant conflict style is the highest style", () => {
  const answers = {};
  for (const item of INTERPERSONAL_ITEMS) {
    answers[item.id] = item.style === "competing" ? 5 : 1;
  }
  const s = computeInterpersonalScores(answers);
  assert.equal(s.dominantStyle, "competing");
  assert.ok(s.conflictCompeting > s.conflictCollaborating);
});

test("interpersonal: conflict styles are normalized to 0-100", () => {
  const answers = {};
  for (const item of INTERPERSONAL_ITEMS) answers[item.id] = 3;
  const s = computeInterpersonalScores(answers);
  for (const key of ["competing", "collaborating", "compromising", "avoiding", "accommodating"]) {
    const score = s["conflict" + key[0].toUpperCase() + key.slice(1)];
    assert.ok(score >= 0 && score <= 100, key);
  }
});
