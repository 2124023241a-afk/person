import test from "node:test";
import assert from "node:assert/strict";
import { COURSE_LIBRARY, recommendCourses } from "../src/lib/courses.ts";
import { computeJobFit } from "../src/lib/job-fit.ts";

const fullInput = {
  bigFive: {
    openness: 4.2,
    conscientiousness: 4.4,
    extraversion: 3.2,
    agreeableness: 3.6,
    neuroticism: 2.0,
  },
  multipleIntelligence: {
    linguistic: 3.6,
    logicalMathematical: 4.7,
    spatial: 3.8,
    musical: 3.0,
    bodilyKinesthetic: 2.8,
    interpersonal: 3.9,
    intrapersonal: 4.2,
    naturalistic: 3.1,
  },
  cognitive: {
    overallScore: 88,
    iqEstimate: 128,
    logicScore: 92,
    memorySpan: 7,
    memoryBackwardSpan: 5,
    speedScore: 80,
    verbalScore: 68,
    numericalScore: 94,
  },
  values: {
    selfDirection: 4.3,
    stimulation: 3.4,
    hedonism: 2.6,
    achievement: 4.5,
    power: 3.0,
    security: 2.9,
    conformity: 2.7,
    tradition: 2.5,
    benevolence: 3.8,
    universalism: 3.4,
  },
  eq: {
    selfAwareness: 4.0,
    emotionRegulation: 3.7,
    empathy: 3.8,
    communication: 4.1,
    conflictResolution: 3.9,
    collaboration: 4.2,
  },
  capability: {
    strength: 3.0,
    endurance: 3.2,
    flexibility: 3.4,
    coordination: 3.3,
    vocabulary: 4.0,
    expression: 4.1,
    comprehension: 4.2,
    planning: 4.5,
    focus: 4.4,
    collaboration: 4.2,
    adaptability: 4.0,
  },
};

test("course library: entries are unique and well-formed", () => {
  assert.equal(new Set(COURSE_LIBRARY.map((c) => c.id)).size, COURSE_LIBRARY.length);
  for (const c of COURSE_LIBRARY) {
    assert.ok(c.titleEn && c.titleZh && c.providerEn && c.providerZh);
    assert.ok(c.whyEn && c.whyZh);
    assert.ok(c.roleKeys.length > 0);
    assert.ok(c.traitKeys.length > 0);
  }
});

test("recommendCourses: returns a bounded list for a complete profile", () => {
  const report = computeJobFit(fullInput);
  const recs = recommendCourses(report, 4);
  assert.ok(recs.length > 0 && recs.length <= 4);
  assert.ok(recs.every((c) => c.titleEn && c.titleZh));
});

test("recommendCourses: empty report returns no courses", () => {
  const report = computeJobFit({});
  assert.equal(recommendCourses(report).length, 0);
});
