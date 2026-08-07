import { getSession } from "@/lib/auth";
import { db } from "@/lib/db";
import { computeFinancialScores, normalizeFinancialInputs } from "@/lib/financial-score";
import { FINANCIAL_FIELDS } from "@/lib/questions/financial";
import { checkResponseQuality } from "@/lib/norms";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await req.json().catch(() => null);
  if (!body || typeof body !== "object") {
    return NextResponse.json({ error: "Invalid data" }, { status: 400 });
  }

  const inputs = normalizeFinancialInputs(body as Record<string, unknown>);
  const inputMap = inputs as unknown as Record<string, number>;
  const quality = checkResponseQuality(
    FINANCIAL_FIELDS.map((f) => ({ dimension: f.group, score: inputMap[f.key], rawScore: inputMap[f.key] })),
    ["buffer", "cashflow", "protection", "progress"]
  );
  const scores = computeFinancialScores(inputs);
  const saved = db.financial.save({ ...inputs, ...scores, userId: session.id, quality: JSON.stringify(quality), completed: true });
  return NextResponse.json({ id: saved.id, financialHealthIndex: saved.financialHealthIndex, quality });
}
