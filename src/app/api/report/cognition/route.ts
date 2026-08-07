import { getSession } from "@/lib/auth";
import { buildCognitionReport, type CognitionMetricInput } from "@/lib/cognition-report";
import { db } from "@/lib/db";
import { NextResponse } from "next/server";

function metric(
  latest: { score?: number; overallScore?: number; decisionIndex?: number } | null,
  all: Array<{ score?: number; overallScore?: number; decisionIndex?: number }>,
  col: string,
  repo: { countAll(): number; percentileOf(col: string, value: number): number | null }
): CognitionMetricInput | null {
  const value = latest ? Number(latest.score ?? latest.overallScore ?? latest.decisionIndex) : null;
  if (value == null || !Number.isFinite(value)) return null;
  const previous = all[1] ? Number(all[1].score ?? all[1].overallScore ?? all[1].decisionIndex) : null;
  return {
    score: value,
    previous: previous != null && Number.isFinite(previous) ? previous : null,
    percentile: repo.percentileOf(col, value),
    sampleSize: repo.countAll(),
  };
}

export async function GET() {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const nBackAll = db.nBack.findAll(session.id) as Array<{ score?: number }>;
  const processingAll = db.processingSpeed.findAll(session.id) as Array<{ score?: number }>;
  const switchingAll = db.taskSwitching.findAll(session.id) as Array<{ score?: number }>;
  const labAll = db.cognitiveLab.findAll(session.id) as Array<{ overallScore?: number }>;
  const criticalAll = db.criticalThinking.findAll(session.id) as Array<{ overallScore?: number }>;
  const decisionAll = db.decision.findAll(session.id) as Array<{ decisionIndex?: number }>;

  const report = buildCognitionReport({
    nBack: metric(nBackAll[0] || null, nBackAll, "score", db.nBack),
    processingSpeed: metric(processingAll[0] || null, processingAll, "score", db.processingSpeed),
    taskSwitching: metric(switchingAll[0] || null, switchingAll, "score", db.taskSwitching),
    cognitiveLab: metric(labAll[0] || null, labAll, "overallScore", db.cognitiveLab),
    criticalThinking: metric(criticalAll[0] || null, criticalAll, "overallScore", db.criticalThinking),
    decision: metric(decisionAll[0] || null, decisionAll, "decisionIndex", db.decision),
  });

  return NextResponse.json(report);
}
