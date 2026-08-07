import { getSession } from "@/lib/auth";
import { db, ChronotypeRecord } from "@/lib/db";
import { NextResponse } from "next/server";

const shape = (r: ChronotypeRecord) => ({
  id: r.id,
  quality: r.quality || null,
  score: r.score,
  type: r.type,
  createdAt: r.createdAt,
});

export async function GET() {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const a = db.chronotype.findLatest(session.id);
  if (!a) return NextResponse.json({ error: "No assessment" }, { status: 404 });
  const all = db.chronotype.findAll(session.id);
  const prev = all.length > 1 ? all[1] : null;
  return NextResponse.json({ current: shape(a), previous: prev ? shape(prev) : null, totalAssessments: all.length });
}
