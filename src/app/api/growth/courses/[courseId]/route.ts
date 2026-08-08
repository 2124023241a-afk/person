import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { db } from "@/lib/db";
import { COURSE_LIBRARY } from "@/lib/courses";
import { getCourseContent } from "@/lib/course-content";
import { computeCourseMastery } from "@/lib/course-mastery";

export async function GET(_req: Request, context: RouteContext<"/api/growth/courses/[courseId]">) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { courseId } = await context.params;
  const course = COURSE_LIBRARY.find((c) => c.id === courseId);
  const content = getCourseContent(courseId);
  if (!course || !content) return NextResponse.json({ error: "Not found" }, { status: 404 });

  const lessonProgress = db.courseLessonProgress.list(session.id, courseId);
  const completedLessons = lessonProgress.filter((p) => p.completed).map((p) => p.lessonId);
  const courseXp = lessonProgress.filter((p) => p.completed).reduce((sum, p) => sum + p.xp, 0);
  const lessonNotes: Record<string, string> = {};
  for (const p of lessonProgress) {
    if (p.notes) lessonNotes[p.lessonId] = p.notes;
  }
  const courseProgress = db.courseProgress.list(session.id).find((p) => p.courseId === courseId) || null;
  const courseStatus = courseProgress?.status || "saved";
  const mastery = computeCourseMastery({
    totalLessons: content.lessons.length,
    completedLessons: completedLessons.length,
    lessons: lessonProgress.map((p) => ({
      completed: p.completed,
      notes: p.notes,
      quizCorrect: p.quizCorrect,
      quizTotal: p.quizTotal,
    })),
    reviewCount: courseProgress?.reviewCount ?? 0,
  });

  return NextResponse.json({
    course,
    content,
    completedLessons,
    lessonNotes,
    courseStatus,
    courseXp,
    baselineRating: courseProgress?.baselineRating ?? null,
    outcomeRating: courseProgress?.outcomeRating ?? null,
    ratingUpdatedAt: courseProgress?.ratingUpdatedAt ?? null,
    reviewCount: courseProgress?.reviewCount ?? 0,
    lastReviewedAt: courseProgress?.lastReviewedAt ?? null,
    mastery,
  });
}
