import { getSession } from "@/lib/auth";
import { db } from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET() {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const all = db.lifestyle.findAll(session.id);
  const assessments = all.slice(0, 100).map((a) => ({
    id: a.id,
    sleepScore: a.sleepScore,
    activityScore: a.activityScore,
    recoveryScore: a.recoveryScore,
    loadScore: a.loadScore,
    energyIndex: a.energyIndex,
    metMinutes: a.metMinutes,
    sleepHours: a.sleepHours,
    stepsPerDay: a.stepsPerDay,
    workHours: a.workHours,
    createdAt: a.createdAt,
  }));
  return NextResponse.json({ assessments, count: all.length, hasMore: all.length > 100 });
}
