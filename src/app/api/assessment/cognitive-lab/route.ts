import { getSession } from "@/lib/auth";
import { db } from "@/lib/db";
import { CognitiveLabResults, computeCognitiveLabScores } from "@/lib/cognitive-lab-score";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await req.json().catch(() => null);
  const results = body?.results as CognitiveLabResults | undefined;
  const validCount = (v: unknown, max: number) =>
    Number.isInteger(Number(v)) && Number(v) >= 0 && Number(v) <= max;
  if (
    !results ||
    results.stroopTotal !== 12 ||
    results.sartTotal !== 24 ||
    results.reasoningTotal !== 6 ||
    !validCount(results.stroopCorrect, 12) ||
    !validCount(results.sartCommission, 24) ||
    !validCount(results.sartOmission, 24) ||
    !validCount(results.reasoningCorrect, 6) ||
    !Number.isFinite(results.stroopAvgMs) || results.stroopAvgMs < 0 || results.stroopAvgMs > 60000 ||
    !Number.isFinite(results.sartAvgMs) || results.sartAvgMs < 0 || results.sartAvgMs > 60000 ||
    !Number.isFinite(results.reasoningTime) || results.reasoningTime < 0 || results.reasoningTime > 3600000
  ) {
    return NextResponse.json({ error: "Invalid data" }, { status: 400 });
  }

  const scores = computeCognitiveLabScores(results);
  const saved = db.cognitiveLab.save({ ...scores, userId: session.id });
  return NextResponse.json({ id: saved.id, overallScore: saved.overallScore });
}
