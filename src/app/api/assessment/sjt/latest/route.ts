import { getSession } from "@/lib/auth";
import { db, SjtRecord } from "@/lib/db";
import { NextResponse } from "next/server";

const shape = (r: SjtRecord) => ({
  id: r.id,
  quality: r.quality || null,
  overallScore: r.overallScore,
  communicationScore: r.communicationScore,
  conflictScore: r.conflictScore,
  executionScore: r.executionScore,
  collaborationScore: r.collaborationScore,
  customerScore: r.customerScore,
  delegationScore: r.delegationScore,
  createdAt: r.createdAt,
});

export async function GET() {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const a = db.sjt.findLatest(session.id);
  if (!a) return NextResponse.json({ error: "No assessment" }, { status: 404 });
  const all = db.sjt.findAll(session.id);
  const prev = all.length > 1 ? all[1] : null;
  return NextResponse.json({ current: shape(a), previous: prev ? shape(prev) : null, totalAssessments: all.length });
}
