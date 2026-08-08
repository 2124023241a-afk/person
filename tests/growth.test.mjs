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

process.env.DB_PATH = ":memory:";
const { db } = await import("../src/lib/db.ts");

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

test("growth: lesson quiz results persist and round trip", () => {
  const user = db.users.create({
    name: "Quiz Probe",
    email: "quiz-" + Date.now() + "@example.com",
    password: "password123",
  });
  const first = db.courseLessonProgress.setQuizResult(user.id, "product-management", "start", 1, 1, 2);
  assert.equal(first.quizCorrect, 1);
  assert.equal(first.quizTotal, 1);
  assert.equal(first.quizAttempts, 2);
  const second = db.courseLessonProgress.setQuizResult(user.id, "product-management", "start", 1, 1, 3);
  assert.equal(second.quizAttempts, 3);
  const listed = db.courseLessonProgress.list(user.id, "product-management")[0];
  assert.equal(listed?.quizCorrect, 1);
  assert.equal(listed?.quizTotal, 1);
  assert.equal(listed?.quizAttempts, 3);
  assert.ok(listed?.quizUpdatedAt);
});

test("growth: course review rounds persist and increment", () => {
  const user = db.users.create({
    name: "Review Probe",
    email: "review-" + Date.now() + "@example.com",
    password: "password123",
  });
  db.courseProgress.upsert(user.id, "product-management", "in-progress");
  const first = db.courseProgress.markReviewed(user.id, "product-management");
  assert.equal(first?.reviewCount, 1);
  assert.ok(first?.lastReviewedAt);
  const second = db.courseProgress.markReviewed(user.id, "product-management");
  assert.equal(second?.reviewCount, 2);
});
