import { getSession } from "@/lib/auth";
import { userAssessments } from "@/lib/assessment-collection";
import { db } from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET() {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const user = db.users.findById(session.id);

  return NextResponse.json({
    exportedAt: new Date().toISOString(),
    user: { id: session.id, name: session.name, email: session.email },
    plan: user?.plan ?? "free",
    assessments: userAssessments(session.id),
    growth: {
      courseProgress: db.courseProgress.list(session.id),
      courseLessonProgress: db.courseLessonProgress.listAll(session.id),
      planActionProgress: db.planActions.list(session.id),
      stories: db.growthStories.listByUser(session.id),
      goals: db.growthGoals.list(session.id),
      activity: db.growthActivities.list(session.id),
      reviews: db.growthReviews.list(session.id),
      coachMessages: db.coachMessages.list(session.id, 500),
      coachWeeklyReports: db.coachWeeklyReports.list(session.id, 1000),
      reportUnlocks: db.reportUnlocks.list(session.id),
    },
    share: db.shareProfiles.findByUser(session.id),
    portfolio: db.portfolio.list(session.id),
  });
}
