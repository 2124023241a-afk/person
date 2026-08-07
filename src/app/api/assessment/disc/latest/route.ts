import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { db, DiscRecord } from "@/lib/db";

const shape = (r: DiscRecord) => ({
  id: r.id,
  d: r.d,
  i: r.i,
  s: r.s,
  c: r.c,
  dominant: r.dominant,
  secondary: r.secondary,
  balance: r.balance,
  createdAt: r.createdAt,
  quality: r.quality?.warnings ?? null,
});

export async function GET() {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const current = db.disc.findLatest(session.id);
  if (!current) return NextResponse.json({ error: "No assessment" }, { status: 404 });
  const all = db.disc.findAll(session.id);
  const previous = all.length > 1 ? all[1] : null;
  return NextResponse.json({
    current: shape(current),
    previous: previous ? shape(previous) : null,
    totalAssessments: all.length,
  });
}
