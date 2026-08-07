import { test } from "node:test";
import assert from "node:assert/strict";
import { checkResponseQuality, checkUniformChoices } from "../src/lib/norms.ts";
import { translateWarning } from "../src/lib/quality-zh.ts";
import { translateWarningJa } from "../src/lib/quality-ja.ts";

test("quality unification: identical choice patterns are flagged", () => {
  const quality = checkUniformChoices([1, 1, 1, 1, 1], "SJT response option");
  assert.equal(quality.valid, false);
  assert.match(quality.warnings[0], /same option/);
});

test("quality unification: mixed choices pass", () => {
  const quality = checkUniformChoices([0, 1, 2, 3, 1], "decision response option");
  assert.equal(quality.valid, true);
  assert.equal(quality.warnings.length, 0);
});

test("quality unification: straight-lining Likert answers are flagged across dimensions", () => {
  const answers = Array.from({ length: 30 }, (_, i) => ({
    dimension: i % 2 === 0 ? "alpha" : "beta",
    score: 4,
  }));
  const quality = checkResponseQuality(answers, ["alpha", "beta"]);
  assert.equal(quality.valid, false);
  assert.ok(quality.lowVarianceDimensions.includes("alpha"));
  assert.ok(quality.lowVarianceDimensions.includes("beta"));
});

test("quality unification: uniform-choice warnings localize to zh and ja", () => {
  const zh = translateWarning("Every answer selected the same option (SJT response option).");
  const ja = translateWarningJa("Every answer selected the same option (SJT response option).");
  assert.match(zh, /同一选项/);
  assert.match(ja, /同じ選択肢/);
});

test("quality unification: low-variance warnings localize new module dimensions", () => {
  const zh = translateWarning("Low response variance in selfDirection.");
  const ja = translateWarningJa("Low response variance in selfDirection.");
  assert.match(zh, /自我导向/);
  assert.match(ja, /自己決定/);
});
