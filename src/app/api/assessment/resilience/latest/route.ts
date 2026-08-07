import { getSession } from "@/lib/auth";
import { db } from "@/lib/db";
import { NextResponse } from "next/server";

interface ResilienceRow {
  id: string;
  growthMindset: number;
  learningAgility: number;
  resilience: number;
  perseverance: number;
  createdAt: string;
}

const shape = (r: ResilienceRow) => ({
  id: r.id,
  growthMindset: r.growthMindset,
  learningAgility: r.learningAgility,
  resilience: r.resilience,
  perseverance: r.perseverance,
  createdAt: r.createdAt,
});

export async function GET() {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const a = db.resilience.findLatest(session.id);
  if (!a) return NextResponse.json({ current: null, previous: null, totalAssessments: 0, quality: null });
  const all = db.resilience.findAll(session.id);
  const prev = all.length > 1 ? all[1] : null;

  return NextResponse.json({
    current: shape(a),
    previous: prev ? shape(prev) : null,
    totalAssessments: all.length,
    quality: a.quality || null,
  });
}
