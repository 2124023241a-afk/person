import test from "node:test";
import assert from "node:assert/strict";
import { computeRiskScores } from "../src/lib/risk-score.ts";
import { RISK_DOMAINS, RISK_ITEMS } from "../src/lib/questions/risk.ts";

test("risk: 20 items cover five domains with 4 items each", () => {
  assert.equal(RISK_ITEMS.length, 20);
  for (const domain of RISK_DOMAINS) {
    assert.equal(RISK_ITEMS.filter((i) => i.domain === domain.key).length, 4, domain.key);
  }
});

test("risk: high likelihood answers produce high domain and overall scores", () => {
  const answers = {};
  for (const item of RISK_ITEMS) answers[item.id] = 5;
  const s = computeRiskScores(answers);
  assert.equal(s.financialScore, 100);
  assert.equal(s.healthScore, 100);
  assert.equal(s.overallScore, 100);
});

test("risk: low likelihood answers produce low scores", () => {
  const answers = {};
  for (const item of RISK_ITEMS) answers[item.id] = 1;
  const s = computeRiskScores(answers);
  assert.equal(s.overallScore, 20);
  assert.ok(Object.values(s).every((v) => v >= 0 && v <= 100));
});
