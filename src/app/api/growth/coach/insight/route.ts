import { getSession } from "@/lib/auth";
import { db } from "@/lib/db";
import { COURSE_LIBRARY } from "@/lib/courses";
import { buildIntegratedInput } from "@/lib/report-input";
import { computeJobFit } from "@/lib/job-fit";
import { buildProactiveInsights } from "@/lib/proactive-coach";
import { getCharacterStrengthsInsights } from "@/lib/character-strengths-report";
import { weekStartKey } from "@/lib/week";
import { NextResponse } from "next/server";

const NEXT_LABELS: Record<string, { labelEn: string; labelZh: string }> = {
  bigFive: { labelEn: "Big Five Personality", labelZh: "大五人格" },
  multipleIntelligence: { labelEn: "Multiple Intelligences", labelZh: "多元智能" },
  cognitive: { labelEn: "Cognitive Ability", labelZh: "认知能力" },
  values: { labelEn: "Values & Motivation", labelZh: "价值观与动机" },
  eq: { labelEn: "EQ & Social", labelZh: "情商与社会能力" },
  capability: { labelEn: "Capability Profile", labelZh: "能力画像" },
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
  const lastReviewDays = lastReview
    ? Math.max(0, Math.floor((Date.now() - new Date(lastReview.createdAt).getTime()) / 86400000))
    : null;
  const inProgressCourse = progress.find((p) => p.status === "in-progress");
  const course = inProgressCourse ? COURSE_LIBRARY.find((c) => c.id === inProgressCourse.courseId) : null;
  const characterStrengths = db.characterStrengths.findLatest(session.id);
  const signatureStrength = characterStrengths
    ? getCharacterStrengthsInsights(characterStrengths as unknown as Record<string, number>, 1)[0]
    : null;

  const insights = buildProactiveInsights({
    completion: report.completion,
    nextAssessment: missingKey ? NEXT_LABELS[missingKey] ?? null : null,
    streak,
    activeGoals: goals.filter((g) => g.status === "active").map((g) => g.title),
    inProgressCourse: course ? { courseId: course.id, titleEn: course.titleEn, titleZh: course.titleZh } : null,
    reviewDue: lastReviewDays === null || lastReviewDays >= 7,
    lastReviewDays,
    signatureStrength: signatureStrength
      ? { labelEn: signatureStrength.labelEn, labelZh: signatureStrength.labelZh, labelJa: signatureStrength.labelJa }
      : null,
    weeklyReportReady: Boolean(db.coachWeeklyReports.find(session.id, weekStartKey())),
  });

  return NextResponse.json({ insights });
}
