import { getSession } from "@/lib/auth";
import { assessmentHistoryRepos } from "@/lib/assessment-collection";
import { db } from "@/lib/db";
import { computeStreak, dateKey } from "@/lib/growth";
import { NextResponse } from "next/server";

const DAYS = 30;

function periodStats(
  sessionId: string,
  sinceIso: string,
  sinceDay: string,
  beforeIso?: string
) {
  const repos = assessmentHistoryRepos();
  const allAssessments = repos.flatMap((r) => r.findAll(sessionId));
  const inWindow = (iso: string) =>
    (!beforeIso || iso < beforeIso) && iso >= sinceIso;
  const activityDays = db.growthActivities.list(sessionId)
    .map((a) => a.day)
    .filter((day) => (!beforeIso || day < beforeIso) && day >= sinceDay);
  const lessons = db.courseLessonProgress.listAll(sessionId);
  const goals = db.growthGoals.list(sessionId);
  const reviews = db.growthReviews.list(sessionId);
  return {
    assessmentsInPeriod: allAssessments.filter((a) => inWindow(a.createdAt)).length,
    assessmentsTotal: allAssessments.length,
    activeDays: activityDays.length,
    activityDays: activityDays.sort(),
    lessonsInPeriod: lessons.filter((l) => l.completed && l.completedAt && inWindow(l.completedAt)).length,
    lessonsTotal: lessons.filter((l) => l.completed).length,
    goalsDoneInPeriod: goals.filter((g) => g.status === "done" && g.completedAt && inWindow(g.completedAt)).length,
    goalsTotal: goals.filter((g) => g.status === "done").length,
    reviewsInPeriod: reviews.filter((r) => inWindow(r.createdAt)).length,
    reviewsTotal: reviews.length,
  };
}

export async function GET() {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const now = Date.now();
  const sinceIso = new Date(now - DAYS * 24 * 60 * 60 * 1000).toISOString();
  const sinceDay = dateKey(new Date(now - DAYS * 24 * 60 * 60 * 1000));
  const prevSinceIso = new Date(now - 2 * DAYS * 24 * 60 * 60 * 1000).toISOString();
  const current = periodStats(session.id, sinceIso, sinceDay);
  const previous = periodStats(session.id, prevSinceIso, dateKey(new Date(now - 2 * DAYS * 24 * 60 * 60 * 1000)), sinceIso);

  return NextResponse.json({
    periodStart: sinceIso,
    streak: computeStreak(db.growthActivities.days(session.id)),
    ...current,
    previous,
  });
}
