import { getSession } from "@/lib/auth";
import { db } from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET() {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const all = db.wellbeing.findAll(session.id);
  const assessments = all.slice(0, 100).map((a) => ({
    id: a.id,
    stressScore: a.stressScore,
    satisfactionScore: a.satisfactionScore,
    meaningScore: a.meaningScore,
    emotionalBalance: a.emotionalBalance,
    wellbeingIndex: a.wellbeingIndex,
    stressRaw: a.stressRaw,
    satisfactionRaw: a.satisfactionRaw,
    createdAt: a.createdAt,
  }));
  return NextResponse.json({ assessments, count: all.length, hasMore: all.length > 100 });
}
