import { test } from "node:test";
import assert from "node:assert/strict";

const { buildCognitionReport } = await import("../src/lib/cognition-report.ts");

const full = {
  nBack: { score: 82, previous: 76, percentile: 62, sampleSize: 40 },
  processingSpeed: { score: 74, previous: null, percentile: 55, sampleSize: 22 },
  taskSwitching: { score: 68, previous: 71, percentile: 48, sampleSize: 15 },
  cognitiveLab: { score: 77, previous: 75, percentile: 60, sampleSize: 31 },
  criticalThinking: { score: 85, previous: 80, percentile: 70, sampleSize: 50 },
  decision: { score: 71, previous: 66, percentile: 52, sampleSize: 9 },
};

test("cognition: combines six objective modules into dimensions", () => {
  const report = buildCognitionReport(full);
  assert.equal(report.available, 6);
  assert.equal(report.dimensions.length, 6);
  assert.ok(report.overallScore > 60 && report.overallScore < 90);
  assert.ok(report.dimensions.find((d) => d.key === "memory").score >= 80);
});

test("cognition: partial data still produces a usable profile", () => {
  const report = buildCognitionReport({
    nBack: full.nBack,
    processingSpeed: null,
    taskSwitching: null,
    cognitiveLab: null,
    criticalThinking: null,
    decision: null,
  });
  assert.equal(report.available, 1);
  assert.equal(report.dimensions.length, 6);
  assert.equal(report.overallScore, 82);
  assert.equal(report.sampleMin, 40);
});

test("cognition: confidence shrinks as sample grows and trends are preserved", () => {
  const report = buildCognitionReport(full);
  const nback = report.metrics.find((m) => m.key === "nBack");
  assert.equal(nback.trend, 6);
  assert.equal(nback.confidence, 5);
  const decision = report.metrics.find((m) => m.key === "decision");
  assert.equal(decision.confidence, 10);
});
