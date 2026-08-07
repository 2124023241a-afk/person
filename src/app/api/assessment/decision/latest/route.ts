import { getSession } from "@/lib/auth";
import { db, DecisionRecord } from "@/lib/db";
import { NextResponse } from "next/server";

const shape = (r: DecisionRecord) => ({
  id: r.id,
  quality: r.quality || null,
  correct: r.correct,
  total: r.total,
  accuracy: r.accuracy,
  avgConfidence: r.avgConfidence,
  calibrationScore: r.calibrationScore,
  overconfidence: r.overconfidence,
  patientChoices: r.patientChoices,
  totalChoices: r.totalChoices,
  timePreferenceScore: r.timePreferenceScore,
  decisionIndex: r.decisionIndex,
  createdAt: r.createdAt,
});

export async function GET() {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const a = db.decision.findLatest(session.id);
  if (!a) return NextResponse.json({ error: "No assessment" }, { status: 404 });
  const all = db.decision.findAll(session.id);
  const prev = all.length > 1 ? all[1] : null;
  return NextResponse.json({ current: shape(a), previous: prev ? shape(prev) : null, totalAssessments: all.length });
}
