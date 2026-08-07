import { test } from "node:test";
import assert from "node:assert/strict";

const { computeJungianScores } = await import("../src/lib/jungian-score.ts");
const { jungianDimensions, jungianQuestions } = await import("../src/lib/questions/jungian.ts");

function answersFor(dimension, score) {
  return jungianQuestions.filter((q) => q.dimension === dimension).map((q) => ({ questionId: q.id, dimension: q.dimension, score }));
}

test("jungian: bank covers 8 functions with 5 items each and unique ids", () => {
  assert.equal(jungianDimensions.length, 8);
  assert.equal(jungianQuestions.length, 40);
  assert.equal(new Set(jungianQuestions.map((q) => q.id)).size, 40);
  for (const dim of jungianDimensions) {
    assert.equal(jungianQuestions.filter((q) => q.dimension === dim.key).length, 5);
    assert.ok(dim.label.length > 0 && dim.labelZh.length > 0 && dim.labelJa.length > 0);
    for (const q of jungianQuestions.filter((x) => x.dimension === dim.key)) {
      assert.ok(q.text.length > 0 && q.textZh.length > 0 && q.textJa.length > 0);
    }
  }
});

test("jungian: all-5 answers produce a 100 score and stable ranking", () => {
  const answers = jungianQuestions.map((q) => ({ questionId: q.id, dimension: q.dimension, score: 5 }));
  const scores = computeJungianScores(answers);
  for (const dim of jungianDimensions) assert.equal(scores[dim.key], 100);
  assert.equal(scores.functionOrder.length, 8);
  assert.ok(scores.dominant && scores.secondary && scores.blindSpot);
});

test("jungian: dominant and blind spot follow the highest and lowest dimensions", () => {
  const answers = [
    ...answersFor("ni", 5),
    ...answersFor("ne", 1),
    ...answersFor("si", 2),
    ...answersFor("se", 3),
    ...answersFor("ti", 2),
    ...answersFor("te", 2),
    ...answersFor("fi", 2),
    ...answersFor("fe", 2),
  ];
  const scores = computeJungianScores(answers);
  assert.equal(scores.dominant, "ni");
  assert.equal(scores.ne, 20);
  assert.ok(scores.functionOrder.indexOf("ni") < scores.functionOrder.indexOf("ne"));
});

test("jungian: scores clamp out-of-range values and missing dimensions default to 50", () => {
  const answers = jungianQuestions.slice(0, 5).map((q) => ({ questionId: q.id, dimension: q.dimension, score: 99 }));
  const scores = computeJungianScores(answers);
  assert.equal(scores.ni, 100);
  assert.equal(scores.ne, 50);
  assert.ok(scores.introvertedScore >= 50);
  assert.ok(scores.extravertedScore >= 50);
});
