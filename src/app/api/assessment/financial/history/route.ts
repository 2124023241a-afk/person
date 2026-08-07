import { asNumber, asString, historyHandler } from "@/lib/assessment-route";
import { db } from "@/lib/db";

export const GET = historyHandler({
  repo: db.financial,
  fields: [
    "id",
    { key: "bufferScore", normalize: asNumber },
    { key: "cashflowScore", normalize: asNumber },
    { key: "protectionScore", normalize: asNumber },
    { key: "progressScore", normalize: asNumber },
    { key: "financialHealthIndex", normalize: asNumber },
    { key: "emergencyFundMonths", normalize: asNumber },
    { key: "savingsRatePercent", normalize: asNumber },
    { key: "debtToIncomePercent", normalize: asNumber },
    { key: "monthlySurplusPercent", normalize: asNumber },
    { key: "createdAt", normalize: asString },
  ],
  limit: 100,
});
