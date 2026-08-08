import test from "node:test";
import assert from "node:assert/strict";
import { collectCourseReviewsDue, nextReviewDue } from "../src/lib/spaced-review.ts";

const NOW = new Date(2026, 7, 3, 12, 0, 0);

test("spaced review: next due starts one day after completion", () => {
  const due = nextReviewDue("2026-08-03T08:00:00.000Z", NOW);
  assert.deepEqual(due, { offset: 1, dueKey: "2026-08-04" });
});

test("spaced review: completed yesterday is due today", () => {
  const due = nextReviewDue("2026-08-02T08:00:00.000Z", NOW);
  assert.deepEqual(due, { offset: 1, dueKey: "2026-08-03" });
});

test("spaced review: completed too long ago has no remaining due date", () => {
  assert.equal(nextReviewDue("2026-07-20T08:00:00.000Z", NOW), null);
  assert.equal(nextReviewDue("not-a-date", NOW), null);
});

test("spaced review: courses are grouped by earliest due lesson", () => {
  const due = collectCourseReviewsDue(
    [
      { courseId: "product-management", lessonId: "start", completedAt: "2026-08-02T08:00:00.000Z" },
      { courseId: "product-management", lessonId: "build", completedAt: "2026-08-01T08:00:00.000Z" },
      { courseId: "data-storytelling", lessonId: "start", completedAt: "2026-08-03T08:00:00.000Z" },
    ],
    (courseId, lessonId) => ({
      courseTitleEn: courseId + " EN",
      courseTitleZh: courseId + " ZH",
      lessonTitleEn: lessonId + " EN",
      lessonTitleZh: lessonId + " ZH",
    }),
    NOW
  );
  assert.equal(due.length, 2);
  assert.equal(due[0].courseId, "product-management");
  assert.equal(due[0].lessonId, "start");
  assert.equal(due[0].dueDays, 0);
  assert.equal(due[1].courseId, "data-storytelling");
  assert.equal(due[1].dueDays, 1);
});
