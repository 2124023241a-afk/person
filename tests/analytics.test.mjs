import { test } from "node:test";
import assert from "node:assert/strict";

process.env.DB_PATH = ":memory:";

const { db } = await import("../src/lib/db.ts");
const { analyticsSummary, recentAnalyticsEvents, trackEvent } = await import("../src/lib/analytics.ts");

test("analytics: trackEvent stores a row and summary exposes it", () => {
  const user = db.users.create({
    name: "Analytics Probe",
    email: "analytics-" + Date.now() + "@example.com",
    password: "password123",
  });
  trackEvent("register", { userId: user.id, meta: { source: "test" } });
  trackEvent("page_view", { path: "/dashboard" });

  const summary = analyticsSummary();
  assert.ok(summary.totals.events >= 2);
  assert.ok(summary.totals.users >= 1);
  assert.ok("activation7" in summary.totals);
  assert.ok(Array.isArray(summary.cohortRetention));
  assert.ok(summary.funnel.length === 4);
  const recent = recentAnalyticsEvents(10);
  assert.ok(recent.some((row) => row.event === "register"));
  assert.ok(recent.some((row) => row.event === "page_view" && row.path === "/dashboard"));
});

test("analytics: summary counts active users from growth activity", () => {
  const user = db.users.create({
    name: "Activity Probe",
    email: "activity-" + Date.now() + "@example.com",
    password: "password123",
  });
  db.growthActivities.touch(user.id, new Date());
  const summary = analyticsSummary();
  assert.ok(summary.totals.activeToday >= 1);
  assert.ok(summary.totals.active7 >= 1);
  assert.ok(summary.totals.active30 >= 1);
});

test("analytics: course ratings aggregate baseline, outcome, and delta", () => {
  const user = db.users.create({
    name: "Rating Probe",
    email: "rating-" + Date.now() + "@example.com",
    password: "password123",
  });
  db.courseProgress.setRating(user.id, "product-management", "baseline", 2);
  db.courseProgress.setRating(user.id, "product-management", "outcome", 4);

  const summary = analyticsSummary();
  assert.equal(summary.courseRatings.withBaseline, 1);
  assert.equal(summary.courseRatings.withOutcome, 1);
  assert.equal(summary.courseRatings.withBoth, 1);
  assert.equal(summary.courseRatings.avgDelta, 2);
  assert.equal(summary.courseRatings.bestCourses[0]?.courseId, "product-management");
  assert.equal(summary.courseRatings.bestCourses[0]?.avgDelta, 2);
});

test("analytics: course mastery aggregates behavior into a score", () => {
  const user = db.users.create({
    name: "Mastery Probe",
    email: "mastery-" + Date.now() + "@example.com",
    password: "password123",
  });
  db.courseLessonProgress.set(user.id, "product-management", "start", true, 10);
  db.courseLessonProgress.setQuizResult(user.id, "product-management", "start", 1, 1, 1);
  db.courseProgress.upsert(user.id, "product-management", "done");
  db.courseProgress.markReviewed(user.id, "product-management");

  const summary = analyticsSummary();
  const row = summary.courseMastery.find((item) => item.courseId === "product-management");
  assert.ok(row);
  assert.equal(row.count, 1);
  assert.equal(row.avgReviewCount, 1);
  assert.ok(row.avgScore > 0);
});
