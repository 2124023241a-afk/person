import { getSession } from "@/lib/auth";
import { CognitiveLabRecord, db } from "@/lib/db";
import { NextResponse } from "next/server";

const shape = (r: CognitiveLabRecord) => ({
  id: r.id,
  stroopAccuracy: r.stroopAccuracy,
  stroopScore: r.stroopScore,
  sartCommission: r.sartCommission,
  sartOmission: r.sartOmission,
  sartScore: r.sartScore,
  reasoningAccuracy: r.reasoningAccuracy,
  reasoningScore: r.reasoningScore,
  overallScore: r.overallScore,
  createdAt: r.createdAt,
});

export async function GET() {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const a = db.cognitiveLab.findLatest(session.id);
  if (!a) return NextResponse.json({ error: "No assessment" }, { status: 404 });
  const all = db.cognitiveLab.findAll(session.id);
  const prev = all.length > 1 ? all[1] : null;
  return NextResponse.json({ current: shape(a), previous: prev ? shape(prev) : null, totalAssessments: all.length });
}
