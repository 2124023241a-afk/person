import { getSession } from "@/lib/auth";
import { db, FinancialRecord } from "@/lib/db";
import { NextResponse } from "next/server";

const shape = (r: FinancialRecord) => ({
  id: r.id,
  quality: r.quality || null,
  emergencyFundMonths: Number(r.emergencyFundMonths),
  savingsRatePercent: Number(r.savingsRatePercent),
  debtToIncomePercent: Number(r.debtToIncomePercent),
  monthlySurplusPercent: Number(r.monthlySurplusPercent),
  incomeStability: Number(r.incomeStability),
  budgetTracking: Number(r.budgetTracking),
  insuranceCoverage: Number(r.insuranceCoverage),
  contingencyPlan: Number(r.contingencyPlan),
  financialStress: Number(r.financialStress),
  investmentDiversification: Number(r.investmentDiversification),
  longTermPlan: Number(r.longTermPlan),
  retirementPlanning: Number(r.retirementPlanning),
  bufferScore: Number(r.bufferScore),
  cashflowScore: Number(r.cashflowScore),
  protectionScore: Number(r.protectionScore),
  progressScore: Number(r.progressScore),
  financialHealthIndex: Number(r.financialHealthIndex),
  createdAt: String(r.createdAt),
});

export async function GET() {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const a = db.financial.findLatest(session.id);
  if (!a) return NextResponse.json({ error: "No assessment" }, { status: 404 });
  const all = db.financial.findAll(session.id);
  const prev = all.length > 1 ? all[1] : null;
  return NextResponse.json({
    current: shape(a),
    previous: prev ? shape(prev) : null,
    totalAssessments: all.length,
    quality: a.quality || null,
  });
}
