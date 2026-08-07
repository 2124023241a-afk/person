import { getSession } from "@/lib/auth";
import { db } from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET() {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const all = db.decision.findAll(session.id);
  const assessments = all.slice(0, 100).map((a) => ({
    id: a.id,
    accuracy: a.accuracy,
    calibrationScore: a.calibrationScore,
    overconfidence: a.overconfidence,
    timePreferenceScore: a.timePreferenceScore,
    decisionIndex: a.decisionIndex,
    createdAt: a.createdAt,
  }));
  return NextResponse.json({ assessments, count: all.length, hasMore: all.length > 100 });
}
