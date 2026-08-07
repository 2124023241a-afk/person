import { getSession } from "@/lib/auth";
import { db } from "@/lib/db";
import { computeRiskScores } from "@/lib/risk-score";
import { RISK_ITEMS } from "@/lib/questions/risk";
import { checkResponseQuality } from "@/lib/norms";
import { validateRecordAnswers } from "@/lib/answer-validation";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await req.json().catch(() => null);
  const answers = body && typeof body === "object" ? (body.answers as Record<string, number> | undefined) : undefined;
  const validated = validateRecordAnswers(
    answers,
    RISK_ITEMS.map((item) => ({ id: item.id, min: 1, max: 5 }))
  );
  if (!validated.ok) return NextResponse.json({ error: validated.error }, { status: 400 });

  const scores = computeRiskScores(validated.values as Record<number, number>);
  const quality = checkResponseQuality(
    RISK_ITEMS.map((item) => ({ dimension: item.domain, score: validated.values[String(item.id)], rawScore: validated.values[String(item.id)] })),
    ["financial", "health", "recreational", "social", "ethical"]
  );
  const saved = db.risk.save({ ...scores, userId: session.id, quality: JSON.stringify(quality) });
  return NextResponse.json({ id: saved.id, overallScore: saved.overallScore, quality });
}
