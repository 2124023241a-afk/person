import { getSession } from "@/lib/auth";
import { db } from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET() {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const all = db.risk.findAll(session.id);
  const assessments = all.slice(0, 100).map((a) => ({
    id: a.id,
    overallScore: a.overallScore,
    financialScore: a.financialScore,
    healthScore: a.healthScore,
    recreationalScore: a.recreationalScore,
    socialScore: a.socialScore,
    ethicalScore: a.ethicalScore,
    createdAt: a.createdAt,
  }));
  return NextResponse.json({ assessments, count: all.length, hasMore: all.length > 100 });
}
