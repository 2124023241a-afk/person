import { test } from "node:test";
import assert from "node:assert/strict";
import { seededRng, shuffle } from "../src/lib/objective-tasks.ts";

test("seeded rng: same seed reproduces the same values within [0, 1)", () => {
  const first = seededRng(42);
  const second = seededRng(42);
  const a = [first(), first(), first()];
  const b = [second(), second(), second()];
  assert.deepEqual(a, b);
  for (const value of a) {
    assert.ok(value >= 0 && value < 1);
  }
});

test("seeded rng: different seeds diverge after the first value", () => {
  const a = seededRng(7);
  const b = seededRng(8);
  const av = [a(), a(), a()];
  const bv = [b(), b(), b()];
  assert.notDeepEqual(av, bv);
});

test("seeded shuffle: same seed produces the same permutation without losing items", () => {
  const source = ["a", "b", "c", "d", "e"];
  const first = shuffle(source, seededRng(11));
  const second = shuffle(source, seededRng(11));
  assert.deepEqual(first, second);
  assert.deepEqual([...first].sort(), [...source].sort());
});
