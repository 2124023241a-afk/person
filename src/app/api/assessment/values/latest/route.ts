import { getSession } from "@/lib/auth";
import { db } from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET() {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const a = db.values.findLatest(session.id);
  if (!a) return NextResponse.json({ error: "No assessment" }, { status: 404 });
  const all = db.values.findAll(session.id);
  const prev = all.length > 1 ? all[1] : null;

  const shape = (r: { id: string; selfDirection: number; stimulation: number; hedonism: number; achievement: number; power: number; security: number; conformity: number; tradition: number; benevolence: number; universalism: number; createdAt: string }) => ({
    id: r.id,
    selfDirection: r.selfDirection,
    stimulation: r.stimulation,
    hedonism: r.hedonism,
    achievement: r.achievement,
    power: r.power,
    security: r.security,
    conformity: r.conformity,
    tradition: r.tradition,
    benevolence: r.benevolence,
    universalism: r.universalism,
    createdAt: r.createdAt,
  });

  return NextResponse.json({
    current: shape(a),
    previous: prev ? shape(prev) : null,
    totalAssessments: all.length,
    quality: a.quality || null,
  });
}
