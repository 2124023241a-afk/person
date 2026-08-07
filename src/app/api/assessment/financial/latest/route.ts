import { asNumber, asString, latestHandler } from "@/lib/assessment-route";
import { db } from "@/lib/db";

export const GET = latestHandler({
  repo: db.financial,
  fields: [
    "id",
    { key: "emergencyFundMonths", normalize: asNumber },
    { key: "savingsRatePercent", normalize: asNumber },
    { key: "debtToIncomePercent", normalize: asNumber },
    { key: "monthlySurplusPercent", normalize: asNumber },
    { key: "incomeStability", normalize: asNumber },
    { key: "budgetTracking", normalize: asNumber },
    { key: "insuranceCoverage", normalize: asNumber },
    { key: "contingencyPlan", normalize: asNumber },
    { key: "financialStress", normalize: asNumber },
    { key: "investmentDiversification", normalize: asNumber },
    { key: "longTermPlan", normalize: asNumber },
    { key: "retirementPlanning", normalize: asNumber },
    { key: "bufferScore", normalize: asNumber },
    { key: "cashflowScore", normalize: asNumber },
    { key: "protectionScore", normalize: asNumber },
    { key: "progressScore", normalize: asNumber },
    { key: "financialHealthIndex", normalize: asNumber },
    { key: "createdAt", normalize: asString },
  ],
  quality: "full",
  recordQuality: "full",
});
