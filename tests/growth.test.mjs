import test from "node:test";
import assert from "node:assert/strict";
import {
  GOAL_TITLE_MAX,
  computeStreak,
  dateKey,
  isValidTargetDate,
  normalizeGoalTitle,
  shiftDateKey,
} from "../src/lib/growth.ts";

const NOW = new Date(2026, 7, 3, 12, 0, 0);

test("growth: dateKey and shiftDateKey stay in local time", () => {
  assert.equal(dateKey(NOW), "2026-08-03");
  assert.equal(shiftDateKey("2026-08-03", -1), "2026-08-02");
  assert.equal(shiftDateKey("2026-01-01", -1), "2025-12-31");
});

test("growth: computeStreak counts consecutive days ending today", () => {
  const days = ["2026-08-03", "2026-08-02", "2026-08-01"];
  assert.equal(computeStreak(days, NOW), 3);
});

test("growth: computeStreak preserves a streak that ended yesterday", () => {
  const days = ["2026-08-02", "2026-08-01", "2026-07-31"];
  assert.equal(computeStreak(days, NOW), 3);
});

test("growth: computeStreak resets when the last activity is older", () => {
  const days = ["2026-08-01", "2026-07-31", "2026-07-30"];
  assert.equal(computeStreak(days, NOW), 0);
  assert.equal(computeStreak([], NOW), 0);
});

test("growth: computeStreak starts fresh with today's first action", () => {
  assert.equal(computeStreak(["2026-08-03"], NOW), 1);
  assert.equal(computeStreak(["2026-08-03", "2026-07-01"], NOW), 1);
});

test("growth: goal titles are normalized and bounded", () => {
  const normalized = normalizeGoalTitle("  finish   the course  ");
  assert.equal(normalized, "finish the course");
  assert.equal(normalized.length <= GOAL_TITLE_MAX, true);
  assert.equal(normalizeGoalTitle("   "), "");
});

test("growth: target date validation accepts real dates only", () => {
  assert.equal(isValidTargetDate("2026-12-31"), true);
  assert.equal(isValidTargetDate("2026-02-29"), false);
  assert.equal(isValidTargetDate("2026-13-01"), false);
  assert.equal(isValidTargetDate("2026/08/03"), false);
  assert.equal(isValidTargetDate(""), false);
});
