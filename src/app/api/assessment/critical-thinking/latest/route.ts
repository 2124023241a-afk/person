import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { db, CriticalThinkingRecord } from "@/lib/db";

const shape = (r: CriticalThinkingRecord) => ({
  id: r.id,
  correct: r.correct,
  total: r.total,
  overallScore: r.overallScore,
  assumptions: r.assumptions,
  deductions: r.deductions,
  inferences: r.inferences,
  arguments: r.arguments,
  createdAt: r.createdAt,
  quality: r.quality?.warnings ?? null,
});

export async function GET() {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const current = db.criticalThinking.findLatest(session.id);
  if (!current) return NextResponse.json({ error: "No assessment" }, { status: 404 });
  const all = db.criticalThinking.findAll(session.id);
  const previous = all.length > 1 ? all[1] : null;
  return NextResponse.json({
    current: shape(current),
    previous: previous ? shape(previous) : null,
    totalAssessments: all.length,
  });
}
