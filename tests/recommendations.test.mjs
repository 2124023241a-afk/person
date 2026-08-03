import test from "node:test";
import assert from "node:assert/strict";
import { getRecommendations } from "../src/lib/recommendations.ts";

test("getRecommendations: high openness surfaces openness books first", () => {
  const recs = getRecommendations({ openness: 4.8, extraversion: 2, conscientiousness: 2, agreeableness: 2, neuroticism: 2 }, 5);
  assert.equal(recs.length, 5);
  assert.ok(recs[0].type === "book");
  assert.ok(recs.some((r) => r.matchDimensions.includes("openness")));
});

test("getRecommendations: low scores match 'low' condition items", () => {
  const recs = getRecommendations({ openness: 1.8, conscientiousness: 1.5, extraversion: 2, agreeableness: 2, neuroticism: 2 }, 10);
  assert.ok(recs.some((r) => r.title === "The Artist's Way")); // openness low
  assert.ok(recs.some((r) => r.title === "Atomic Habits")); // conscientiousness low
});

test("getRecommendations: high neuroticism gets stress/meditation suggestions", () => {
  const recs = getRecommendations({ neuroticism: 4.6, openness: 2, extraversion: 2, conscientiousness: 2, agreeableness: 2 }, 6);
  assert.ok(recs.some((r) => r.matchDimensions.includes("neuroticism") && r.matchCondition === "high"));
});

test("getRecommendations: ordering is books -> courses -> exercises -> careers", () => {
  const recs = getRecommendations({ openness: 4.8, logicalMathematical: 4.6, spatial: 4.4, conscientiousness: 4.6, agreeableness: 4.4, interpersonal: 4.5, extraversion: 4.3 }, 20);
  const types = recs.map((r) => r.type);
  const order = ["book", "course", "exercise", "career"];
  let last = -1;
  for (const t of types) {
    const idx = order.indexOf(t);
    assert.ok(idx >= last, `types out of order: ${types.join(",")}`);
    last = idx;
  }
});

test("getRecommendations: unknown scores do not match", () => {
  const recs = getRecommendations({ someOtherDim: 4.9 }, 5);
  assert.equal(recs.length, 0);
});
