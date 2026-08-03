import { getSession } from "@/lib/auth";
import { db } from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET() {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const all = db.capability.findAll(session.id);
  const hasMore = all.length > 100;
  const list = all.slice(0, 100);
  const assessments = list.map((a) => ({
    id: a.id,
    heightCm: a.heightCm || 0,
    weightKg: a.weightKg || 0,
    age: a.age || 0,
    sleepHours: a.sleepHours || 0,
    exercisePerWeek: a.exercisePerWeek || 0,
    stepsPerDay: a.stepsPerDay || 0,
    strength: a.strength,
    endurance: a.endurance,
    flexibility: a.flexibility,
    coordination: a.coordination,
    vocabulary: a.vocabulary,
    expression: a.expression,
    comprehension: a.comprehension,
    planning: a.planning,
    focus: a.focus,
    collaboration: a.collaboration,
    adaptability: a.adaptability,
    createdAt: a.createdAt,
  }));
  return NextResponse.json({ assessments, count: all.length, hasMore });
}
