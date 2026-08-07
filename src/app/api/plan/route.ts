import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { db, effectivePlan } from "@/lib/db";
import { buildIntegratedInput } from "@/lib/report-input";
import { computeJobFit } from "@/lib/job-fit";
import { recommendCourses } from "@/lib/courses";
import { getCourseContent } from "@/lib/course-content";
import { computeStreak } from "@/lib/growth";
import { buildPersonalPlan } from "@/lib/plan";

function planPayload(sessionId: string) {
  const report = computeJobFit(buildIntegratedInput(sessionId));
  const courses = recommendCourses(report, 3);
  const progress = db.courseProgress.list(sessionId);
  const goals = db.growthGoals.list(sessionId);
  const reviews = db.growthReviews.list(sessionId);
  const activityDays = db.growthActivities.days(sessionId);
  const streak = computeStreak(activityDays);

  let nextLesson: { courseId: string; titleEn: string; titleZh: string } | null = null;
  for (const item of progress) {
    if (item.status === "done") continue;
    const content = getCourseContent(item.courseId);
    if (!content) continue;
    const completedIds = db.courseLessonProgress.list(sessionId, item.courseId)
      .filter((p) => p.completed)
      .map((p) => p.lessonId);
    const next = content.lessons.find((lesson) => !completedIds.includes(lesson.id));
    if (next) {
      nextLesson = { courseId: item.courseId, titleEn: next.titleEn, titleZh: next.titleZh };
      break;
    }
  }

  const lastReview = reviews[0] || null;
  const reviewDays = lastReview ? Math.max(0, Math.floor((Date.now() - new Date(lastReview.createdAt).getTime()) / 86400000)) : -1;
  const plan = buildPersonalPlan({
    report,
    courses,
    nextLesson,
    hasActiveGoal: goals.some((g) => g.status === "active"),
    reviewDue: reviewDays < 0 || reviewDays >= 7,
    gap: report.profileGaps[0]
      ? { labelEn: report.profileGaps[0].labelEn, labelZh: report.profileGaps[0].labelZh }
      : null,
  });

  const doneMap: Record<string, boolean> = {};
  for (const p of db.planActions.list(sessionId)) {
    doneMap[`${p.phase}:${p.actionId}`] = p.done;
  }

  return { plan, done: doneMap, streak, completion: report.completion };
}

export async function GET() {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const user = db.users.findById(session.id);
  const effective = effectivePlan(user);
  return NextResponse.json({
    ...planPayload(session.id),
    isPro: effective.plan === "pro",
  });
}

export async function PATCH(req: Request) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const body = await req.json().catch(() => null);
  const phase = typeof body?.phase === "string" ? body.phase : "";
  const actionId = typeof body?.actionId === "string" ? body.actionId : "";
  const done = body?.done === true;
  if (!phase || !actionId) return NextResponse.json({ error: "Invalid data" }, { status: 400 });
  db.planActions.set(session.id, phase, actionId, done);
  return NextResponse.json(planPayload(session.id));
}
