import test from "node:test";
import assert from "node:assert/strict";
import { CAREER_ROLES, computeJobFit } from "../src/lib/job-fit.ts";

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

test("job fit: role library has 12 unique roles with balanced trait weights", () => {
  assert.equal(CAREER_ROLES.length, 12);
  assert.equal(new Set(CAREER_ROLES.map((r) => r.key)).size, 12);
  for (const role of CAREER_ROLES) {
    const total = role.traits.reduce((sum, t) => sum + t.weight, 0);
    assert.ok(Math.abs(total - 1) < 0.001, `${role.key} trait weights sum to 1`);
    assert.ok(role.nameEn && role.nameZh);
    assert.ok(role.directionsEn.length >= 2 && role.directionsZh.length >= 2);
  }
});

test("job fit: complete profile ranks analytical roles first", () => {
  const report = computeJobFit(fullInput);
  assert.equal(report.readiness, "complete");
  assert.equal(report.roles.length, 12);
  assert.ok(["data-analyst", "software-engineer", "researcher-scientist"].includes(report.topRole.role.key));
  assert.ok(report.topRole.fitScore >= 80);
  assert.ok(report.profileStrengths.length > 0);
  assert.ok(report.profileGaps.length >= 0);
  assert.ok(report.enterpriseSummaryEn.includes(report.topRole.role.nameEn));
  assert.ok(report.directionsEn.length === 3);
});

test("job fit: partial input stays within bounds and reports coverage", () => {
  const report = computeJobFit({ bigFive: fullInput.bigFive });
  assert.equal(report.readiness, "partial");
  assert.equal(report.completion, 1);
  assert.ok(report.roles.length > 0 && report.roles.length <= 12);
  for (const r of report.roles) {
    assert.ok(r.coverage < 1);
    assert.ok(r.fitScore >= 0 && r.fitScore <= 100);
  }
  assert.ok(report.directionsEn.length > 0);
});

test("job fit: empty input returns an empty report", () => {
  const report = computeJobFit({});
  assert.equal(report.readiness, "empty");
  assert.equal(report.roles.length, 0);
  assert.equal(report.topRole, null);
  assert.equal(report.enterpriseSummaryEn, "");
});
