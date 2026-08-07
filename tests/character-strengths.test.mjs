import { test } from "node:test";
import assert from "node:assert/strict";

const { characterStrengthsDimensions, characterStrengthsQuestions } = await import("../src/lib/questions/character-strengths.ts");
const { getCharacterStrengthsGrowth, getCharacterStrengthsInsights } = await import("../src/lib/character-strengths-report.ts");
const { characterStrengthsQuestionsZh } = await import("../src/lib/questions/character-strengths-zh.ts");
const { characterStrengthsDimensionJa, characterStrengthsQuestionsJa } = await import("../src/lib/questions/character-strengths-ja.ts");

test("character strengths bank: 24 dimensions with 2 items each plus attention checks", () => {
  assert.equal(characterStrengthsDimensions.length, 24);
  assert.equal(characterStrengthsQuestions.length, 50);
  const attention = characterStrengthsQuestions.filter((q) => q.attentionCheck);
  assert.equal(attention.length, 2);
  const scored = characterStrengthsQuestions.filter((q) => !q.attentionCheck);
  const counts = new Map();
  for (const q of scored) counts.set(q.dimension, (counts.get(q.dimension) || 0) + 1);
  assert.equal(counts.size, 24);
  for (const count of counts.values()) assert.equal(count, 2);
  for (const q of characterStrengthsQuestions) assert.ok(characterStrengthsQuestionsZh[q.id]);
  for (const q of characterStrengthsQuestions) assert.ok(characterStrengthsQuestionsJa[q.id]);
  for (const d of characterStrengthsDimensions) assert.ok(characterStrengthsDimensionJa[d.key]);
});

test("character strengths report: strengths and growth are sorted", () => {
  const scores = {
    creativity: 5, curiosity: 4, judgment: 3, loveOfLearning: 2, perspective: 4,
    bravery: 3, perseverance: 2, honesty: 5, zest: 4, love: 3,
    kindness: 4, socialIntelligence: 3, teamwork: 2, fairness: 4, leadership: 3,
    forgiveness: 2, humility: 4, prudence: 3, selfRegulation: 2, appreciationOfBeauty: 4,
    gratitude: 5, hope: 3, humor: 4, spirituality: 2,
  };
  const top = getCharacterStrengthsInsights(scores, 5);
  const growth = getCharacterStrengthsGrowth(scores, 3);
  assert.equal(top[0].key, "creativity");
  assert.equal(top[0].score, 100);
  assert.ok(top[0].score >= top[4].score);
  assert.ok(growth[0].score <= growth[growth.length - 1].score);
});
