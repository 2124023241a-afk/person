import test from "node:test";
import assert from "node:assert/strict";
import { buildPersonalPlan } from "../src/lib/plan.ts";

const report = {
  completion: 3,
  readiness: "partial",
  topRole: {
    role: {
      key: "data-analyst",
      nameEn: "Data Analyst",
      nameZh: "数据分析师",
      taglineEn: "",
      taglineZh: "",
      summaryEn: "",
      summaryZh: "",
      traits: [],
      directionsEn: ["Build a portfolio"],
      directionsZh: ["做作品集"],
    },
    fitScore: 80,
    coverage: 60,
    strengths: [],
    gaps: [],
  },
  roles: [],
  profileStrengths: [{ key: "logicalMathematical", labelEn: "Logical-Math", labelZh: "逻辑数学", score: 80 }],
  profileGaps: [{ key: "communication", labelEn: "Communication", labelZh: "沟通", score: 45 }],
  enterpriseSummaryEn: "",
  enterpriseSummaryZh: "",
  directionsEn: [],
  directionsZh: [],
};

test("plan: builds three phases with actionable items", () => {
  const plan = buildPersonalPlan({
    report,
    courses: [{ id: "data-analysis", titleEn: "Data Analytics", titleZh: "数据分析", providerEn: "", providerZh: "", category: "technical", levelEn: "", levelZh: "", durationEn: "", durationZh: "", whyEn: "", whyZh: "", traitKeys: [], roleKeys: [] }],
    nextLesson: null,
    hasActiveGoal: false,
    reviewDue: true,
    gap: { labelEn: "Communication", labelZh: "沟通" },
  });
  assert.equal(plan.phases.length, 3);
  assert.ok(plan.phases[0].actions.length >= 3);
  assert.ok(plan.phases[2].actions.length >= 3);
  assert.equal(plan.phases[0].actions[0].id, "profile");
  assert.ok(plan.phases[2].actions.some((a) => a.id === "certificate"));
});
