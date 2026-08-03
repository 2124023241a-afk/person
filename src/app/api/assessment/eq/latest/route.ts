import { getSession } from "@/lib/auth";
import { db } from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET() {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const a = db.eq.findLatest(session.id);
  if (!a) return NextResponse.json({ error: "No assessment" }, { status: 404 });
  const all = db.eq.findAll(session.id);
  const prev = all.length > 1 ? all[1] : null;

  const shape = (r: { id: string; selfAwareness: number; emotionRegulation: number; empathy: number; communication: number; conflictResolution: number; collaboration: number; createdAt: string }) => ({
    id: r.id,
    selfAwareness: r.selfAwareness,
    emotionRegulation: r.emotionRegulation,
    empathy: r.empathy,
    communication: r.communication,
    conflictResolution: r.conflictResolution,
    collaboration: r.collaboration,
    createdAt: r.createdAt,
  });

  return NextResponse.json({
    current: shape(a),
    previous: prev ? shape(prev) : null,
    totalAssessments: all.length,
    quality: a.quality || null,
  });
}
