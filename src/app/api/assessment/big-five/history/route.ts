import { getSession } from "@/lib/auth";
import { db } from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET() {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const all = db.bigFive.findAll(session.id);
  const hasMore = all.length > 100;
  const list = all.slice(0, 100);
  const assessments = list.map((a) => ({
    id: a.id,
    openness: a.openness,
    conscientiousness: a.conscientiousness,
    extraversion: a.extraversion,
    agreeableness: a.agreeableness,
    neuroticism: a.neuroticism,
    createdAt: a.createdAt,
  }));
  return NextResponse.json({ assessments, count: all.length, hasMore });
}
