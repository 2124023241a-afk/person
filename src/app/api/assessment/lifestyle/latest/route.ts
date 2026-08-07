import { getSession } from "@/lib/auth";
import { db, LifestyleRecord } from "@/lib/db";
import { NextResponse } from "next/server";

const shape = (r: LifestyleRecord) => ({
  id: String(r.id),
  sleepHours: Number(r.sleepHours),
  sleepQuality: Number(r.sleepQuality),
  sleepRegular: Number(r.sleepRegular),
  exerciseDays: Number(r.exerciseDays),
  moderateMinutes: Number(r.moderateMinutes),
  vigorousMinutes: Number(r.vigorousMinutes),
  stepsPerDay: Number(r.stepsPerDay),
  sedentaryHours: Number(r.sedentaryHours),
  stressDays: Number(r.stressDays),
  recoveryQuality: Number(r.recoveryQuality),
  restBreaks: Number(r.restBreaks),
  energyAfterWork: Number(r.energyAfterWork),
  workHours: Number(r.workHours),
  screenHours: Number(r.screenHours),
  pressureLevel: Number(r.pressureLevel),
  sleepScore: Number(r.sleepScore),
  activityScore: Number(r.activityScore),
  recoveryScore: Number(r.recoveryScore),
  loadScore: Number(r.loadScore),
  energyIndex: Number(r.energyIndex),
  metMinutes: Number(r.metMinutes),
  createdAt: String(r.createdAt),
});

export async function GET() {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const a = db.lifestyle.findLatest(session.id);
  if (!a) return NextResponse.json({ error: "No assessment" }, { status: 404 });
  const all = db.lifestyle.findAll(session.id);
  const prev = all.length > 1 ? all[1] : null;
  return NextResponse.json({
    current: shape(a),
    previous: prev ? shape(prev) : null,
    totalAssessments: all.length,
  });
}
