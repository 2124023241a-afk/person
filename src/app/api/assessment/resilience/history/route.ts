import { getSession } from "@/lib/auth";
import { db } from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET() {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const all = db.resilience.findAll(session.id);
  const hasMore = all.length > 100;
  const assessments = all.slice(0, 100).map((a) => ({
    id: a.id,
    growthMindset: a.growthMindset,
    learningAgility: a.learningAgility,
    resilience: a.resilience,
    perseverance: a.perseverance,
    createdAt: a.createdAt,
  }));
  return NextResponse.json({ assessments, count: all.length, hasMore });
}
