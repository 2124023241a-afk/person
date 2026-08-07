import { getSession } from "@/lib/auth";
import { db, LearningStyleRecord } from "@/lib/db";
import { NextResponse } from "next/server";

const shape = (r: LearningStyleRecord) => ({
  id: r.id,
  quality: r.quality || null,
  visualScore: r.visualScore,
  auditoryScore: r.auditoryScore,
  kinestheticScore: r.kinestheticScore,
  type: r.type,
  createdAt: r.createdAt,
});

export async function GET() {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const a = db.learningStyle.findLatest(session.id);
  if (!a) return NextResponse.json({ error: "No assessment" }, { status: 404 });
  const all = db.learningStyle.findAll(session.id);
  const prev = all.length > 1 ? all[1] : null;
  return NextResponse.json({ current: shape(a), previous: prev ? shape(prev) : null, totalAssessments: all.length });
}
