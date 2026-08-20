import test from "node:test";
import assert from "node:assert/strict";

const { buildCoachCheckin } = await import("../src/lib/coach-checkin.ts");

test("coach checkin: next assessment is the highest priority", () => {
  const checkin = buildCoachCheckin({
    completion: 2,
    nextAssessmentLabel: "Values & Motivation",
    streak: 1,
    activeGoalCount: 0,
    inProgressCourseTitle: null,
    reviewDue: true,
    weeklyReportReady: false,
  });
  assert.equal(checkin.key, "next-assessment");
  assert.match(checkin.title.en, /Values & Motivation/);
});

test("coach checkin: weekly report is surfaced when the rest is complete", () => {
  const checkin = buildCoachCheckin({
    completion: 6,
    nextAssessmentLabel: null,
    streak: 5,
    activeGoalCount: 1,
    inProgressCourseTitle: null,
    reviewDue: false,
    weeklyReportReady: true,
  });
  assert.equal(checkin.key, "weekly-report");
  assert.equal(checkin.href, "/growth");
});
