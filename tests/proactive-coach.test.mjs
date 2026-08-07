import { test } from "node:test";
import assert from "node:assert/strict";

const { buildProactiveInsights } = await import("../src/lib/proactive-coach.ts");

test("proactive coach: next assessment and weekly review are prioritized", () => {
  const insights = buildProactiveInsights({
    completion: 3,
    nextAssessment: { labelEn: "Values & Motivation", labelZh: "价值观与动机" },
    streak: 2,
    activeGoals: ["Read one chapter"],
    inProgressCourse: null,
    reviewDue: true,
    lastReviewDays: 9,
    signatureStrength: { labelEn: "Creativity", labelZh: "创造力", labelJa: "創造性" },
  });
  assert.equal(insights[0].key, "next-assessment");
  assert.equal(insights[1].key, "use-strength");
  assert.equal(insights[2].key, "weekly-review");
  assert.ok(insights.length <= 3);
  assert.ok(insights[0].href.startsWith("/"));
});

test("proactive coach: missing goal and in-progress course produce focused nudges", () => {
  const insights = buildProactiveInsights({
    completion: 6,
    nextAssessment: null,
    streak: 5,
    activeGoals: [],
    inProgressCourse: { courseId: "product-management", titleEn: "Product Management", titleZh: "产品管理" },
    reviewDue: false,
    lastReviewDays: 1,
    signatureStrength: { labelEn: "Creativity", labelZh: "创造力", labelJa: "創造性" },
  });
  assert.equal(insights[0].key, "use-strength");
  assert.equal(insights[1].key, "set-goal");
  assert.ok(insights.some((item) => item.key === "continue-course" && item.href.includes("product-management")));
});
