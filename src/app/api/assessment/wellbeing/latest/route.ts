import { getSession } from "@/lib/auth";
import { db, WellbeingRecord } from "@/lib/db";
import { NextResponse } from "next/server";

const shape = (r: WellbeingRecord) => ({
  id: r.id,
  stressRaw: r.stressRaw,
  stressScore: r.stressScore,
  satisfactionRaw: r.satisfactionRaw,
  satisfactionScore: r.satisfactionScore,
  meaningRaw: r.meaningRaw,
  meaningScore: r.meaningScore,
  positiveAffect: r.positiveAffect,
  negativeAffect: r.negativeAffect,
  emotionalBalance: r.emotionalBalance,
  wellbeingIndex: r.wellbeingIndex,
  createdAt: r.createdAt,
});

export async function GET() {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const a = db.wellbeing.findLatest(session.id);
  if (!a) return NextResponse.json({ error: "No assessment" }, { status: 404 });
  const all = db.wellbeing.findAll(session.id);
  const prev = all.length > 1 ? all[1] : null;
  return NextResponse.json({ current: shape(a), previous: prev ? shape(prev) : null, quality: a.quality || null, totalAssessments: all.length });
}
