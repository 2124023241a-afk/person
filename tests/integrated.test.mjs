import test from "node:test";
import assert from "node:assert/strict";
import { buildGrowthPlan, buildIntegratedReport } from "../src/lib/integrated.ts";

const fullInput = {
  bigFive: {
    openness: 4.2,
    conscientiousness: 4.0,
    extraversion: 3.6,
    agreeableness: 4.0,
    neuroticism: 2.0,
  },
  multipleIntelligence: {
    linguistic: 3.4,
    logicalMathematical: 4.4,
    spatial: 4.0,
    musical: 3.0,
    bodilyKinesthetic: 2.8,
    interpersonal: 4.2,
    intrapersonal: 3.6,
    naturalistic: 3.2,
  },
  cognitive: {
    overallScore: 72,
    iqEstimate: 120,
    logicScore: 78,
    memorySpan: 6,
    speedScore: 65,
  },
  values: {
    selfDirection: 4.0,
    stimulation: 4.0,
    hedonism: 4.0,
    achievement: 4.0,
    power: 4.0,
    security: 4.0,
    conformity: 4.0,
    tradition: 4.0,
    benevolence: 4.0,
    universalism: 4.0,
  },
  eq: {
    selfAwareness: 4.0,
    emotionRegulation: 4.0,
    empathy: 4.0,
    communication: 4.0,
    conflictResolution: 4.0,
    collaboration: 4.0,
  },
  capability: {
    strength: 4.0,
    endurance: 4.0,
    flexibility: 4.0,
    coordination: 4.0,
    vocabulary: 4.0,
    expression: 4.0,
    comprehension: 4.0,
    planning: 4.0,
    focus: 4.0,
    collaboration: 4.0,
    adaptability: 4.0,
  },
};

test("integrated: complete input marks all six assessments and empty missing list", () => {
  const report = buildIntegratedReport(fullInput);
  assert.equal(report.readiness, "complete");
  assert.equal(report.completion, 6);
  assert.deepEqual(report.missing, []);
  assert.equal(report.overallScore, Math.round((Math.round((4.2 + 4.0 + 3.6 + 4.0 + 2.0) * 20 / 5) + Math.round((3.4 + 4.4 + 4.0 + 3.0 + 2.8 + 4.2 + 3.6 + 3.2) * 20 / 8) + 72 + 80 + 80 + 80) / 6));
});

test("integrated: high openness + logical math surfaces analytical innovation theme", () => {
  const report = buildIntegratedReport(fullInput);
  assert.ok(report.themes.some((t) => t.key === "analyticalInnovation"));
});

test("integrated: advice starts with a high-priority strength action", () => {
  const report = buildIntegratedReport(fullInput);
  assert.ok(report.advice.some((a) => a.id === "leverage-strength" && a.priority === "high"));
  assert.ok(report.advice.every((a) => a.actions.length > 0));
});

test("integrated: partial input reports missing cognitive assessment", () => {
  const report = buildIntegratedReport({
    ...fullInput,
    cognitive: null,
  });
  assert.equal(report.readiness, "partial");
  assert.equal(report.completion, 5);
  assert.ok(report.missing.includes("cognitive"));
});

test("integrated: empty input returns empty readiness and no themes", () => {
  const report = buildIntegratedReport({ bigFive: null, multipleIntelligence: null, cognitive: null, values: null, eq: null, capability: null });
  assert.equal(report.readiness, "empty");
  assert.equal(report.completion, 0);
  assert.equal(report.themes.length, 0);
  assert.equal(report.advice.length, 0);
});

test("integrated: values add a value-clarity theme and alignment advice", () => {
  const report = buildIntegratedReport(fullInput);
  assert.ok(report.themes.some((t) => t.key === "valueClarity"));
  assert.ok(report.advice.some((a) => a.id === "values-alignment"));
});

test("integrated: eq adds a social-emotional theme", () => {
  const report = buildIntegratedReport(fullInput);
  assert.ok(report.themes.some((t) => t.key === "socialEmotional"));
});

test("integrated: capability adds an everyday-capability theme", () => {
  const report = buildIntegratedReport(fullInput);
  assert.ok(report.themes.some((t) => t.key === "everydayCapability"));
});

test("integrated: growth plan has four weeks with actions", () => {
  const report = buildIntegratedReport(fullInput);
  const plan = buildGrowthPlan(report);
  assert.equal(plan.length, 4);
  assert.equal(plan[0].week, 1);
  for (const week of plan) {
    assert.ok(week.actionsEn.length > 0);
    assert.ok(week.actionsZh.length > 0);
    assert.ok(week.focusEn.length > 0 && week.focusZh.length > 0);
  }
});

test("integrated: low conscientiousness creates a development advice item", () => {
  const report = buildIntegratedReport({
    ...fullInput,
    bigFive: { ...fullInput.bigFive, conscientiousness: 2.0 },
  });
  assert.ok(report.development.some((d) => d.dimension === "conscientiousness"));
  assert.ok(report.advice.some((a) => a.id === "develop-conscientiousness"));
});

test("integrated: resources include matched recommendations", () => {
  const report = buildIntegratedReport(fullInput);
  assert.ok(report.resources.length > 0);
  assert.ok(report.resources.some((r) => r.type === "book"));
});
