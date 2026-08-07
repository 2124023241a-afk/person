import { getSession } from "@/lib/auth";
import { db, BrainDominanceRecord } from "@/lib/db";
import { NextResponse } from "next/server";

const shape = (r: BrainDominanceRecord) => ({
  id: r.id,
  quality: r.quality || null,
  leftScore: r.leftScore,
  rightScore: r.rightScore,
  type: r.type,
  createdAt: r.createdAt,
});

export async function GET() {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const a = db.brainDominance.findLatest(session.id);
  if (!a) return NextResponse.json({ error: "No assessment" }, { status: 404 });
  const all = db.brainDominance.findAll(session.id);
  const prev = all.length > 1 ? all[1] : null;
  return NextResponse.json({ current: shape(a), previous: prev ? shape(prev) : null, totalAssessments: all.length });
}
