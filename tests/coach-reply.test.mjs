import test from "node:test";
import assert from "node:assert/strict";
import { buildCoachAnswer, buildCoachSuggestions } from "../src/lib/coach-reply.ts";

function makeState(overrides = {}) {
  const course = { id: "course-1", titleEn: "Focus Course", titleZh: "专注课程" };
  return {
    question: "What should I do?",
    lang: "zh",
    report: {
      completion: 3,
      profileStrengths: [{ labelEn: "Focus", labelZh: "专注", labelJa: "集中", score: 80 }],
      profileGaps: [{ labelEn: "Planning", labelZh: "规划", labelJa: "計画", score: 40 }],
    },
    courses: [course],
    resilienceGrowth: null,
    characterTop: [],
    characterGrowth: [],
    activeGoals: [],
    inProgressCourse: null,
    courseById: new Map([[course.id, course]]),
    streak: 2,
    history: [],
    lastReview: null,
    daysSinceReview: null,
    plan: { phases: [] },
    firstPhase: null,
    nextAction: null,
    doneCount: 0,
    totalCount: 0,
    strength: { labelEn: "Focus", labelZh: "专注", labelJa: "集中", score: 80 },
    gap: { labelEn: "Planning", labelZh: "规划", labelJa: "計画", score: 40 },
    topRole: null,
    topCourse: course,
    lifestyle: null,
    financial: null,
    wellbeing: null,
    interpersonal: null,
    decision: null,
    sjt: null,
    cognitiveLab: null,
    risk: null,
    criticalThinking: null,
    disc: null,
    chronotype: null,
    brainDominance: null,
    learningStyle: null,
    characterStrengths: null,
    styleZh: {},
    styleJa: {},
    typeJa: {},
    ...overrides,
  };
}

test("coach reply: gap question names the clearest growth area", () => {
  const answer = buildCoachAnswer(makeState({ question: "我的短板怎么补？" }));
  assert.ok(answer.zh.includes("规划"));
  assert.ok(answer.zh.includes("专注课程"));
});

test("coach reply: energy question uses lifestyle scores when present", () => {
  const answer = buildCoachAnswer(makeState({
    question: "我的精力怎么样？",
    lifestyle: {
      energyIndex: 72,
      sleepScore: 68,
      activityScore: 80,
      recoveryScore: 60,
      loadScore: 55,
      sleepHours: 6.5,
      sedentaryHours: 6,
    },
  }));
  assert.ok(answer.zh.includes("72"));
  assert.ok(answer.zh.includes("睡眠"));
});

test("coach reply: suggestions stay trilingual and complete", () => {
  const suggestions = buildCoachSuggestions();
  assert.equal(suggestions.length, 8);
  for (const item of suggestions) {
    assert.ok(item.en.length > 0);
    assert.ok(item.zh.length > 0);
    assert.ok(item.ja.length > 0);
  }
});
