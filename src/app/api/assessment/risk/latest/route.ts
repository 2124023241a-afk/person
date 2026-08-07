import { getSession } from "@/lib/auth";
import { db, RiskRecord } from "@/lib/db";
import { NextResponse } from "next/server";

const shape = (r: RiskRecord) => ({
  id: r.id,
  quality: r.quality || null,
  financialScore: r.financialScore,
  healthScore: r.healthScore,
  recreationalScore: r.recreationalScore,
  socialScore: r.socialScore,
  ethicalScore: r.ethicalScore,
  overallScore: r.overallScore,
  createdAt: r.createdAt,
});

export async function GET() {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const a = db.risk.findLatest(session.id);
  if (!a) return NextResponse.json({ error: "No assessment" }, { status: 404 });
  const all = db.risk.findAll(session.id);
  const prev = all.length > 1 ? all[1] : null;
  return NextResponse.json({ current: shape(a), previous: prev ? shape(prev) : null, totalAssessments: all.length });
}
