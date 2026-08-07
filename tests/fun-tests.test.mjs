import test from "node:test";
import assert from "node:assert/strict";
import { computeChronotype } from "../src/lib/chronotype-score.ts";
import { computeBrainDominance } from "../src/lib/brain-dominance-score.ts";
import { computeLearningStyle } from "../src/lib/learning-style-score.ts";
import { CHRONOTYPE_ITEMS } from "../src/lib/questions/chronotype.ts";
import { BRAIN_DOMINANCE_ITEMS } from "../src/lib/questions/brain-dominance.ts";
import { LEARNING_STYLE_ITEMS } from "../src/lib/questions/learning-style.ts";

test("chronotype: morning answers produce a morning type and high score", () => {
  const answers = {};
  for (const item of CHRONOTYPE_ITEMS) answers[item.id] = item.morningness ? 5 : 1;
  const r = computeChronotype(answers);
  assert.equal(r.type, "morning");
  assert.equal(r.score, 60);
});

test("chronotype: evening answers produce an evening type and low score", () => {
  const answers = {};
  for (const item of CHRONOTYPE_ITEMS) answers[item.id] = item.morningness ? 1 : 5;
  const r = computeChronotype(answers);
  assert.equal(r.type, "evening");
  assert.equal(r.score, 12);
});

test("brain dominance: left-leaning answers produce a left type", () => {
  const answers = {};
  for (const item of BRAIN_DOMINANCE_ITEMS) answers[item.id] = item.rightBrained ? 1 : 5;
  const r = computeBrainDominance(answers);
  assert.equal(r.type, "left");
  assert.equal(r.leftScore, 80);
  assert.equal(r.rightScore, 20);
});

test("brain dominance: right-leaning answers produce a right type", () => {
  const answers = {};
  for (const item of BRAIN_DOMINANCE_ITEMS) answers[item.id] = item.rightBrained ? 5 : 1;
  const r = computeBrainDominance(answers);
  assert.equal(r.type, "right");
  assert.equal(r.leftScore, 0);
  assert.equal(r.rightScore, 100);
});

test("learning style: visual answers produce a visual type", () => {
  const answers = {};
  for (const item of LEARNING_STYLE_ITEMS) answers[item.id] = item.category === "visual" ? 5 : 1;
  const r = computeLearningStyle(answers);
  assert.equal(r.type, "visual");
  assert.equal(r.visualScore, 100);
  assert.ok(r.auditoryScore < r.visualScore);
});

test("learning style: near ties produce a mixed type", () => {
  const answers = {};
  for (const item of LEARNING_STYLE_ITEMS) {
    answers[item.id] = item.category === "visual" ? 4 : item.category === "auditory" && item.id !== 8 ? 4 : 3;
  }
  const r = computeLearningStyle(answers);
  assert.equal(r.type, "mixed");
});

test("fun test banks: item counts and categories are complete", () => {
  assert.equal(CHRONOTYPE_ITEMS.length, 12);
  assert.equal(BRAIN_DOMINANCE_ITEMS.length, 12);
  assert.equal(LEARNING_STYLE_ITEMS.length, 12);
  assert.equal(LEARNING_STYLE_ITEMS.filter((i) => i.category === "visual").length, 4);
  assert.equal(LEARNING_STYLE_ITEMS.filter((i) => i.category === "auditory").length, 4);
  assert.equal(LEARNING_STYLE_ITEMS.filter((i) => i.category === "kinesthetic").length, 4);
});
