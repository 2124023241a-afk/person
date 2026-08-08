import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { db } from "@/lib/db";
import { COURSE_LIBRARY } from "@/lib/courses";
import { getCourseContent } from "@/lib/course-content";
import { dateKey } from "@/lib/growth";
import { collectCourseReviewsDue } from "@/lib/spaced-review";

const STATUSES = ["saved", "in-progress", "done"] as const;

function summary(sessionId: string) {
  const progress = db.courseProgress.list(sessionId);
  const lessonProgress: Record<string, { completed: number; total: number }> = {};
  for (const item of progress) {
    const content = getCourseContent(item.courseId);
    const completed = db.courseLessonProgress.list(sessionId, item.courseId).filter((p) => p.completed).length;
    lessonProgress[item.courseId] = { completed, total: content?.lessons.length || 0 };
  }
  const completed = progress
    .filter((p) => p.status === "done")
    .sort((a, b) => (b.completedAt || "").localeCompare(a.completedAt || ""));
  const nextLessons: Array<{ courseId: string; lessonId: string; titleEn: string; titleZh: string }> = [];
  for (const item of progress) {
    if (item.status === "done") continue;
    const content = getCourseContent(item.courseId);
    if (!content) continue;
    const completedIds = db.courseLessonProgress.list(sessionId, item.courseId)
      .filter((p) => p.completed)
      .map((p) => p.lessonId);
    const next = content.lessons.find((lesson) => !completedIds.includes(lesson.id));
    if (next) {
      nextLessons.push({ courseId: item.courseId, lessonId: next.id, titleEn: next.titleEn, titleZh: next.titleZh });
    }
  }
  const allLessonProgress = db.courseLessonProgress.listAll(sessionId);
  const reviewsDue = collectCourseReviewsDue(allLessonProgress, (courseId, lessonId) => {
    const course = COURSE_LIBRARY.find((c) => c.id === courseId);
    const lesson = getCourseContent(courseId)?.lessons.find((l) => l.id === lessonId);
    if (!course || !lesson) return null;
    return {
      courseTitleEn: course.titleEn,
      courseTitleZh: course.titleZh,
      lessonTitleEn: lesson.titleEn,
      lessonTitleZh: lesson.titleZh,
    };
  });
  const totalXp = allLessonProgress.reduce((sum, p) => sum + p.xp, 0);
  const todayXp = allLessonProgress
    .filter((p) => dateKey(new Date(p.updatedAt)) === dateKey(new Date()))
    .reduce((sum, p) => sum + p.xp, 0);
  const level = Math.floor(totalXp / 100) + 1;
  return {
    progress,
    lessonProgress,
    nextLessons,
    completedCount: completed.length,
    lastCompletedAt: completed[0]?.completedAt || null,
    reviewsDue,
    streak: db.growthActivities.streak(sessionId),
    totalXp,
    todayXp,
    level,
    levelProgress: totalXp % 100,
  };
}

export async function GET() {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  return NextResponse.json(summary(session.id));
}

export async function POST(req: Request) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const body = await req.json().catch(() => null);
  const courseId = typeof body?.courseId === "string" ? body.courseId : "";
  const status = STATUSES.includes(body?.status) ? body.status : "";
  if (!courseId || !status) return NextResponse.json({ error: "Invalid data" }, { status: 400 });
  db.courseProgress.upsert(session.id, courseId, status);
  return NextResponse.json(summary(session.id));
}
