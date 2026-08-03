import { getSession } from "@/lib/auth";
import { db } from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET() {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const a = db.capability.findLatest(session.id);
  if (!a) return NextResponse.json({ error: "No assessment" }, { status: 404 });
  const all = db.capability.findAll(session.id);
  const prev = all.length > 1 ? all[1] : null;

  const shape = (r: typeof a) => ({
    id: r.id,
    heightCm: r.heightCm || 0,
    weightKg: r.weightKg || 0,
    age: r.age || 0,
    sleepHours: r.sleepHours || 0,
    exercisePerWeek: r.exercisePerWeek || 0,
    stepsPerDay: r.stepsPerDay || 0,
    strength: r.strength,
    endurance: r.endurance,
    flexibility: r.flexibility,
    coordination: r.coordination,
    vocabulary: r.vocabulary,
    expression: r.expression,
    comprehension: r.comprehension,
    planning: r.planning,
    focus: r.focus,
    collaboration: r.collaboration,
    adaptability: r.adaptability,
    createdAt: r.createdAt,
  });

  return NextResponse.json({
    current: shape(a),
    previous: prev ? shape(prev) : null,
    totalAssessments: all.length,
    quality: a.quality || null,
  });
}
