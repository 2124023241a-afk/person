import { test } from "node:test";
import assert from "node:assert/strict";
import { FINANCIAL_FIELDS, FINANCIAL_GROUPS } from "../src/lib/questions/financial.ts";
import { computeFinancialScores, normalizeFinancialInputs } from "../src/lib/financial-score.ts";

test("financial bank: 12 fields cover four groups", () => {
  assert.equal(FINANCIAL_FIELDS.length, 12);
  assert.equal(FINANCIAL_GROUPS.length, 4);
  for (const group of FINANCIAL_GROUPS) {
    assert.equal(FINANCIAL_FIELDS.filter((f) => f.group === group.key).length, 3);
  }
});

test("financial scoring: strong inputs produce a high index", () => {
  const scores = computeFinancialScores({
    emergencyFundMonths: 8,
    savingsRatePercent: 25,
    debtToIncomePercent: 10,
    monthlySurplusPercent: 30,
    incomeStability: 5,
    budgetTracking: 5,
    insuranceCoverage: 5,
    contingencyPlan: 5,
    financialStress: 1,
    investmentDiversification: 5,
    longTermPlan: 5,
    retirementPlanning: 5,
  });
  assert.ok(scores.financialHealthIndex >= 85, String(scores.financialHealthIndex));
  assert.ok(scores.bufferScore >= 85);
  assert.ok(scores.cashflowScore >= 85);
});

test("financial scoring: weak inputs produce a low index", () => {
  const scores = computeFinancialScores({
    emergencyFundMonths: 0,
    savingsRatePercent: 0,
    debtToIncomePercent: 120,
    monthlySurplusPercent: 0,
    incomeStability: 1,
    budgetTracking: 1,
    insuranceCoverage: 1,
    contingencyPlan: 1,
    financialStress: 5,
    investmentDiversification: 1,
    longTermPlan: 1,
    retirementPlanning: 1,
  });
  assert.ok(scores.financialHealthIndex <= 15, String(scores.financialHealthIndex));
  assert.ok(scores.protectionScore <= 15);
});

test("financial scoring: normalize clamps invalid numeric inputs", () => {
  const inputs = normalizeFinancialInputs({
    emergencyFundMonths: 99,
    savingsRatePercent: -5,
    debtToIncomePercent: 500,
    monthlySurplusPercent: 30,
    incomeStability: 9,
    budgetTracking: 2,
    insuranceCoverage: 3,
    contingencyPlan: 4,
    financialStress: 2,
    investmentDiversification: 3,
    longTermPlan: 4,
    retirementPlanning: 2,
  });
  assert.equal(inputs.emergencyFundMonths, 24);
  assert.equal(inputs.savingsRatePercent, 0);
  assert.equal(inputs.debtToIncomePercent, 300);
  assert.equal(inputs.incomeStability, 5);
});
