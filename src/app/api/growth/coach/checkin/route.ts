import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { db } from "@/lib/db";
import { COURSE_LIBRARY } from "@/lib/courses";
import { buildIntegratedInput } from "@/lib/report-input";
import { computeJobFit } from "@/lib/job-fit";
import { buildCoachCheckin } from "@/lib/coach-checkin";
import { weekStartKey } from "@/lib/week";

const NEXT_LABELS: Record<string, string> = {
  bigFive: "Big Five Personality",
  multipleIntelligence: "Multiple Intelligences",
  cognitive: "Cognitive Ability",
  values: "Values & Motivation",
  eq: "EQ & Social",
  capability: "Capability Profile",
};

export async function GET() {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const input = buildIntegratedInput(session.id);
  const report = computeJobFit(input);
  const missingKey = (["bigFive", "multipleIntelligence", "cognitive", "values", "eq", "capability"] as const)
    .find((key) => !input[key]);
  const goals = db.growthGoals.list(session.id);
  const progress = db.courseProgress.list(session.id);
  const streak = db.growthActivities.streak(session.id);
  const lastReview = db.growthReviews.list(session.id)[0] || null;
  const reviewDue = lastReview
    ? Math.floor((Date.now() - new Date(lastReview.createdAt).getTime()) / 86400000) >= 7
    : true;
  const inProgress = progress.find((p) => p.status === "in-progress");
  const course = inProgress ? COURSE_LIBRARY.find((c) => c.id === inProgress.courseId) : null;
  const weeklyReportReady = Boolean(db.coachWeeklyReports.find(session.id, weekStartKey()));

  const checkin = buildCoachCheckin({
    completion: report.completion,
    nextAssessmentLabel: missingKey ? NEXT_LABELS[missingKey] || null : null,
    streak,
    activeGoalCount: goals.filter((g) => g.status === "active").length,
    inProgressCourseTitle: course?.titleEn || null,
    reviewDue,
    weeklyReportReady,
  });

  return NextResponse.json({ checkin });
}
