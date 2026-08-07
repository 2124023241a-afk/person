import test from "node:test";
import assert from "node:assert/strict";
import { DISC_ITEMS } from "../src/lib/questions/disc.ts";
import { computeDiscScores } from "../src/lib/disc-score.ts";

test("disc bank: 24 items with balanced trait pairings", () => {
  assert.equal(DISC_ITEMS.length, 24);
  const counts = {};
  for (const item of DISC_ITEMS) {
    const key = [item.leftTrait, item.rightTrait].sort().join("-");
    counts[key] = (counts[key] || 0) + 1;
    assert.ok(item.leftZh.length > 0 && item.rightZh.length > 0);
    assert.ok(item.leftJa.length > 0 && item.rightJa.length > 0);
  }
  assert.deepEqual(counts, { "C-D": 4, "C-I": 4, "C-S": 4, "D-I": 4, "D-S": 4, "I-S": 4 });
});

test("disc scoring: dominant style matches the highest count", () => {
  const answers = DISC_ITEMS.map((item) => ({ itemId: item.id, side: "left" }));
  const scores = computeDiscScores(answers);
  const counts = { D: 0, I: 0, S: 0, C: 0 };
  for (const item of DISC_ITEMS) counts[item.leftTrait] += 1;
  const expected = Object.entries(counts).sort((a, b) => b[1] - a[1])[0][0];
  assert.equal(scores.dominant, expected);
});

test("disc scoring: balanced choices produce high balance", () => {
  const answers = DISC_ITEMS.map((item, i) => ({ itemId: item.id, side: (i % 2 === 0 ? "left" : "right") }));
  const scores = computeDiscScores(answers);
  assert.ok(scores.balance >= 50);
});
