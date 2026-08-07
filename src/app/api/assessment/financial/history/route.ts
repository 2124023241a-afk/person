import { getSession } from "@/lib/auth";
import { db } from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET() {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const all = db.financial.findAll(session.id);
  const assessments = all.slice(0, 100).map((a) => ({
    id: a.id,
    bufferScore: Number(a.bufferScore),
    cashflowScore: Number(a.cashflowScore),
    protectionScore: Number(a.protectionScore),
    progressScore: Number(a.progressScore),
    financialHealthIndex: Number(a.financialHealthIndex),
    emergencyFundMonths: Number(a.emergencyFundMonths),
    savingsRatePercent: Number(a.savingsRatePercent),
    debtToIncomePercent: Number(a.debtToIncomePercent),
    monthlySurplusPercent: Number(a.monthlySurplusPercent),
    createdAt: String(a.createdAt),
  }));
  return NextResponse.json({ assessments, count: all.length, hasMore: all.length > 100 });
}
