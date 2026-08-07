import { test } from "node:test";
import assert from "node:assert/strict";
import {
  validateChoiceAnswers,
  validateLikertAnswers,
  validateRecordAnswers,
} from "../src/lib/answer-validation.ts";

const bank = [
  { id: 1, dimension: "a", reversed: false },
  { id: 2, dimension: "a", reversed: true },
  { id: 3, dimension: "b", attentionCheck: true, expectedScore: 4 },
];

test("likert validation accepts valid answers and applies reversal from the bank", () => {
  const result = validateLikertAnswers(
    [
      { questionId: 1, dimension: "a", score: 4 },
      { questionId: 2, dimension: "a", score: 2, rawScore: 2 },
      { questionId: 3, dimension: "b", score: 4 },
    ],
    bank,
    1,
    5
  );
  assert.equal(result.ok, true);
  if (result.ok) {
    assert.equal(result.items[0].score, 4);
    assert.equal(result.items[1].score, 4);
    assert.equal(result.items[1].reversed, true);
    assert.equal(result.items[2].attentionCheck, true);
  }
});

test("likert validation rejects forged ids, duplicates, and out-of-range scores", () => {
  assert.equal(
    validateLikertAnswers(
      [
        { questionId: 999, dimension: "a", score: 3 },
        { questionId: 2, dimension: "a", score: 3 },
        { questionId: 3, dimension: "b", score: 3 },
      ],
      bank,
      1,
      5
    ).ok,
    false
  );
  assert.equal(
    validateLikertAnswers(
      [
        { questionId: 1, dimension: "a", score: 3 },
        { questionId: 1, dimension: "a", score: 3 },
        { questionId: 3, dimension: "b", score: 3 },
      ],
      bank,
      1,
      5
    ).ok,
    false
  );
  assert.equal(
    validateLikertAnswers(
      [
        { questionId: 1, dimension: "a", score: 9 },
        { questionId: 2, dimension: "a", score: 3 },
        { questionId: 3, dimension: "b", score: 3 },
      ],
      bank,
      1,
      5
    ).ok,
    false
  );
});

test("likert validation rejects dimension mismatches and wrong lengths", () => {
  assert.equal(
    validateLikertAnswers(
      [
        { questionId: 1, dimension: "zzz", score: 3 },
        { questionId: 2, dimension: "a", score: 3 },
        { questionId: 3, dimension: "b", score: 3 },
      ],
      bank,
      1,
      5
    ).ok,
    false
  );
  assert.equal(
    validateLikertAnswers([{ questionId: 1, dimension: "a", score: 3 }], bank, 1, 5).ok,
    false
  );
});

test("record validation rejects unknown keys and out-of-range values", () => {
  const items = [
    { id: 1, min: 1, max: 5 },
    { id: 2, min: 1, max: 5 },
  ];
  assert.equal(validateRecordAnswers({ 1: 3, 2: 4 }, items).ok, true);
  assert.equal(validateRecordAnswers({ 1: 3, 2: 4, 3: 5 }, items).ok, false);
  assert.equal(validateRecordAnswers({ 1: 6, 2: 4 }, items).ok, false);
  assert.equal(validateRecordAnswers({ 1: "x", 2: 4 }, items).ok, false);
});

test("choice validation rejects unknown ids, duplicates, and invalid options", () => {
  const bankItems = [
    { id: 1, options: ["a", "b", "c"] },
    { id: 2, options: ["a", "b"] },
  ];
  const idOf = (a) => (Number.isInteger(Number(a.itemId)) ? Number(a.itemId) : null);
  const valid = (a, item) => {
    const option = Number(a.option);
    return Number.isInteger(option) && option >= 0 && option < (item.options?.length ?? 0);
  };
  assert.equal(
    validateChoiceAnswers(
      [
        { itemId: 1, option: 2 },
        { itemId: 2, option: 1 },
      ],
      bankItems,
      idOf,
      valid
    ).ok,
    true
  );
  assert.equal(
    validateChoiceAnswers(
      [
        { itemId: 99, option: 1 },
        { itemId: 2, option: 1 },
      ],
      bankItems,
      idOf,
      valid
    ).ok,
    false
  );
  assert.equal(
    validateChoiceAnswers(
      [
        { itemId: 1, option: 1 },
        { itemId: 1, option: 1 },
      ],
      bankItems,
      idOf,
      valid
    ).ok,
    false
  );
  assert.equal(
    validateChoiceAnswers(
      [
        { itemId: 1, option: 5 },
        { itemId: 2, option: 1 },
      ],
      bankItems,
      idOf,
      valid
    ).ok,
    false
  );
});
