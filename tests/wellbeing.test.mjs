import test from "node:test";
import assert from "node:assert/strict";
import { computeWellbeingScores } from "../src/lib/wellbeing-score.ts";
import { WELLBEING_ITEMS } from "../src/lib/questions/wellbeing.ts";

test("wellbeing: low stress, high satisfaction produce high scores", () => {
  const answers = {};
  for (const item of WELLBEING_ITEMS) {
    if (item.group === "stress") answers[item.id] = 0;
    else if (item.group === "affect") answers[item.id] = item.positive ? 5 : 1;
    else answers[item.id] = 7;
  }
  const s = computeWellbeingScores(answers);
  assert.equal(s.stressRaw, 16); // reversed items add 4 each
  assert.equal(s.stressScore, 60);
  assert.equal(s.satisfactionScore, 100);
  assert.equal(s.emotionalBalance, 100);
  assert.ok(s.wellbeingIndex > 50);
});

test("wellbeing: high stress and low satisfaction lower the index", () => {
  const answers = {};
  for (const item of WELLBEING_ITEMS) {
    if (item.group === "stress") answers[item.id] = item.reversed ? 0 : 4;
    else if (item.group === "affect") answers[item.id] = item.positive ? 1 : 5;
    else answers[item.id] = 1;
  }
  const s = computeWellbeingScores(answers);
  assert.equal(s.stressRaw, 40);
  assert.equal(s.stressScore, 0);
  assert.equal(s.satisfactionScore, 0);
  assert.equal(s.emotionalBalance, 0);
  assert.ok(s.wellbeingIndex < 40);
});

test("wellbeing: reverse-scored stress item counts correctly", () => {
  const answers = {};
  for (const item of WELLBEING_ITEMS) answers[item.id] = item.group === "stress" ? 4 : 1;
  const s = computeWellbeingScores(answers);
  assert.equal(s.stressRaw, 24);
  assert.equal(s.stressScore, 40);
});
