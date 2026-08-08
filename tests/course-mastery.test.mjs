import test from "node:test";
import assert from "node:assert/strict";
import { computeCourseMastery } from "../src/lib/course-mastery.ts";

const lessons = (overrides = {}) => Array.from({ length: 5 }, (_, i) => ({
  completed: true,
  notes: "note " + i,
  quizCorrect: 1,
  quizTotal: 1,
  ...overrides,
}));

test("course mastery: full engagement scores 100", () => {
  const result = computeCourseMastery({
    totalLessons: 5,
    completedLessons: 5,
    lessons: lessons(),
    reviewCount: 3,
  });
  assert.equal(result.score, 100);
  assert.equal(result.completion, 100);
  assert.equal(result.quiz, 100);
  assert.equal(result.notes, 100);
  assert.equal(result.review, 100);
  assert.equal(result.answeredQuizzes, 5);
});

test("course mastery: no signals returns null", () => {
  const result = computeCourseMastery({
    totalLessons: 5,
    completedLessons: 0,
    lessons: lessons({ completed: false, notes: null, quizCorrect: null, quizTotal: null }),
    reviewCount: 0,
  });
  assert.equal(result.score, null);
  assert.equal(result.quiz, null);
});

test("course mastery: partial engagement blends completion, quiz, notes, and review", () => {
  const result = computeCourseMastery({
    totalLessons: 5,
    completedLessons: 5,
    lessons: [
      { completed: true, notes: "x", quizCorrect: 1, quizTotal: 1 },
      { completed: true, notes: "x", quizCorrect: 0, quizTotal: 1 },
      { completed: true, notes: null, quizCorrect: null, quizTotal: null },
      { completed: true, notes: null, quizCorrect: null, quizTotal: null },
      { completed: true, notes: null, quizCorrect: null, quizTotal: null },
    ],
    reviewCount: 0,
  });
  assert.equal(result.completion, 100);
  assert.equal(result.quiz, 50);
  assert.equal(result.notes, 40);
  assert.equal(result.review, 0);
  assert.equal(result.score, 59);
});

test("course mastery: whitespace-only notes are not counted", () => {
  const result = computeCourseMastery({
    totalLessons: 2,
    completedLessons: 1,
    lessons: [
      { completed: true, notes: "   ", quizCorrect: null, quizTotal: null },
      { completed: false, notes: null, quizCorrect: null, quizTotal: null },
    ],
    reviewCount: 0,
  });
  assert.equal(result.notes, 0);
  assert.equal(result.score, 20);
});
