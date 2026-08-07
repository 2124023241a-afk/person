import { FINANCIAL_FIELDS } from "./questions/financial.ts";

export interface FinancialInputs {
  emergencyFundMonths: number;
  savingsRatePercent: number;
  debtToIncomePercent: number;
  monthlySurplusPercent: number;
  incomeStability: number;
  budgetTracking: number;
  insuranceCoverage: number;
  contingencyPlan: number;
  financialStress: number;
  investmentDiversification: number;
  longTermPlan: number;
  retirementPlanning: number;
}

export interface FinancialScores extends FinancialInputs {
  bufferScore: number;
  cashflowScore: number;
  protectionScore: number;
  progressScore: number;
  financialHealthIndex: number;
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

function scaleScore(value: number, reverse = false): number {
  const v = clamp(value, 1, 5);
  const raw = reverse ? 5 - v : v - 1;
  return Math.round((raw / 4) * 100);
}

export function normalizeFinancialInputs(input: Record<string, unknown>): FinancialInputs {
  const out: Record<string, number> = {};
  for (const field of FINANCIAL_FIELDS) {
    const raw = Number(input[field.key]);
    const min = field.type === "scale" ? 1 : field.min ?? 0;
    const max = field.type === "scale" ? 5 : field.max ?? 100;
    out[field.key] = Number.isFinite(raw) ? clamp(raw, min, max) : field.type === "scale" ? 3 : 0;
  }
  return out as unknown as FinancialInputs;
}

export function computeFinancialScores(input: FinancialInputs): FinancialScores {
  const bufferScore = Math.round(
    (clamp((input.emergencyFundMonths / 6) * 100, 0, 100) +
      clamp((input.savingsRatePercent / 20) * 100, 0, 100) +
      clamp(100 - (input.debtToIncomePercent / 50) * 100, 0, 100)) / 3
  );
  const cashflowScore = Math.round(
    (clamp((input.monthlySurplusPercent / 20) * 100, 0, 100) +
      scaleScore(input.incomeStability) +
      scaleScore(input.budgetTracking)) / 3
  );
  const protectionScore = Math.round(
    (scaleScore(input.insuranceCoverage) +
      scaleScore(input.contingencyPlan) +
      scaleScore(input.financialStress, true)) / 3
  );
  const progressScore = Math.round(
    (scaleScore(input.investmentDiversification) +
      scaleScore(input.longTermPlan) +
      scaleScore(input.retirementPlanning)) / 3
  );
  const financialHealthIndex = Math.round(
    bufferScore * 0.3 + cashflowScore * 0.3 + protectionScore * 0.2 + progressScore * 0.2
  );

  return {
    ...input,
    bufferScore,
    cashflowScore,
    protectionScore,
    progressScore,
    financialHealthIndex,
  };
}
