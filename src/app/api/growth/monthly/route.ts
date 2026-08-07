import { getSession } from "@/lib/auth";
import { db } from "@/lib/db";
import { computeStreak, dateKey } from "@/lib/growth";
import { NextResponse } from "next/server";

const DAYS = 30;

export async function GET() {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const now = Date.now();
  const sinceIso = new Date(now - DAYS * 24 * 60 * 60 * 1000).toISOString();
  const sinceDay = dateKey(new Date(now - DAYS * 24 * 60 * 60 * 1000));

  const repos: Array<{ findAll(userId: string): Array<{ createdAt: string }> }> = [
    db.bigFive, db.mi, db.cognitive, db.values, db.eq, db.capability, db.mbti,
    db.resilience, db.lifestyle, db.financial, db.decision, db.sjt, db.criticalThinking,
    db.disc, db.wellbeing, db.interpersonal, db.risk, db.cognitiveLab, db.chronotype,
    db.brainDominance, db.learningStyle,
  ];
  const allAssessments = repos.flatMap((r) => r.findAll(session.id));

  const activityDays = db.growthActivities.list(session.id)
    .map((a) => a.day)
    .filter((day) => day >= sinceDay);
  const lessons = db.courseLessonProgress.listAll(session.id);
  const goals = db.growthGoals.list(session.id);
  const reviews = db.growthReviews.list(session.id);

  return NextResponse.json({
    periodStart: sinceIso,
    assessmentsInPeriod: allAssessments.filter((a) => a.createdAt >= sinceIso).length,
    assessmentsTotal: allAssessments.length,
    activeDays: activityDays.length,
    activityDays: activityDays.sort(),
    streak: computeStreak(db.growthActivities.days(session.id)),
    lessonsInPeriod: lessons.filter((l) => l.completed && l.completedAt && l.completedAt >= sinceIso).length,
    lessonsTotal: lessons.filter((l) => l.completed).length,
    goalsDoneInPeriod: goals.filter((g) => g.status === "done" && g.completedAt && g.completedAt >= sinceIso).length,
    goalsTotal: goals.filter((g) => g.status === "done").length,
    reviewsInPeriod: reviews.filter((r) => r.createdAt >= sinceIso).length,
    reviewsTotal: reviews.length,
  });
}
