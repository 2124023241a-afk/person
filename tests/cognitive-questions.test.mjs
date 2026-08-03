import test from "node:test";
import assert from "node:assert/strict";
import { digitSpanConfig, matrixItems, numericalItems, symbolItems, verbalItems } from "../src/lib/questions/cognitive.ts";

function decode(code) {
  return {
    shape: code & 0x7,
    fill: (code >> 3) & 0x7,
    rotation: (code >> 6) & 0x3,
    color: (code >> 8) & 0x7,
  };
}

test("cognitive bank: matrix items are complete and well-formed", () => {
  assert.equal(matrixItems.length, 24);
  const ids = matrixItems.map((m) => m.id);
  assert.equal(new Set(ids).size, ids.length);
  assert.deepEqual([...ids].sort((a, b) => a - b), ids);

  for (const item of matrixItems) {
    assert.equal(item.grid.length, 3);
    for (const row of item.grid) assert.equal(row.length, 3);
    assert.equal(item.grid[2][2], -1);
    assert.equal(item.options.length, 4);
    assert.ok(item.correctIndex >= 0 && item.correctIndex < 4);

    for (const cell of item.grid.flat().filter((c) => c !== -1)) {
      const d = decode(cell);
      assert.ok(d.shape >= 0 && d.shape <= 7, `shape out of range in item ${item.id}`);
      assert.ok(d.fill >= 0 && d.fill <= 7, `fill out of range in item ${item.id}`);
      assert.ok(d.rotation >= 0 && d.rotation <= 3, `rotation out of range in item ${item.id}`);
      assert.ok(d.color >= 0 && d.color <= 7, `color out of range in item ${item.id}`);
    }
    for (const opt of item.options.flat()) {
      const d = decode(opt);
      assert.ok(d.shape >= 0 && d.shape <= 7, `option shape out of range in item ${item.id}`);
      assert.ok(d.fill >= 0 && d.fill <= 7, `option fill out of range in item ${item.id}`);
      assert.ok(d.rotation >= 0 && d.rotation <= 3, `option rotation out of range in item ${item.id}`);
      assert.ok(d.color >= 0 && d.color <= 7, `option color out of range in item ${item.id}`);
    }
  }
});

test("cognitive bank: matrix difficulty and paradigm are labeled", () => {
  for (const item of matrixItems) {
    assert.ok(["easy", "medium", "hard", "expert"].includes(item.difficulty), `bad difficulty in item ${item.id}`);
    assert.ok(typeof item.paradigm === "string" && item.paradigm.length > 0);
  }
});

test("cognitive bank: symbol items are consistent and varied", () => {
  assert.equal(symbolItems.length, 24);
  const ids = symbolItems.map((s) => s.id);
  assert.equal(new Set(ids).size, ids.length);
  for (const item of symbolItems) {
    assert.equal(item.left === item.right, item.same, `inconsistent symbol item ${item.id}`);
  }
  assert.ok(symbolItems.some((s) => s.same));
  assert.ok(symbolItems.some((s) => !s.same));
});

test("cognitive bank: digit span config matches the working-memory paradigm", () => {
  assert.equal(digitSpanConfig.type, "forward");
  assert.equal(digitSpanConfig.startLength, 3);
  assert.equal(digitSpanConfig.maxLength, 9);
  assert.ok(digitSpanConfig.trialsPerLength >= 2);
});

test("cognitive bank: objective verbal and numerical items are well-formed", () => {
  assert.equal(verbalItems.length, 20);
  assert.equal(numericalItems.length, 20);
  for (const items of [verbalItems, numericalItems]) {
    const ids = items.map((i) => i.id);
    assert.equal(new Set(ids).size, ids.length);
    for (const item of items) {
      assert.equal(item.options.length, 4, `options in item ${item.id}`);
      assert.ok(item.correctIndex >= 0 && item.correctIndex < 4, `correctIndex in item ${item.id}`);
      assert.ok(item.prompt.length > 5);
    }
  }
});
