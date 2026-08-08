import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { db } from "@/lib/db";
import { COURSE_LIBRARY } from "@/lib/courses";
import { getCourseContent } from "@/lib/course-content";
import { computeCourseMastery } from "@/lib/course-mastery";

export async function POST(_req: Request, context: RouteContext<"/api/growth/courses/[courseId]/review">) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { courseId } = await context.params;
  const course = COURSE_LIBRARY.find((c) => c.id === courseId);
  const content = getCourseContent(courseId);
  if (!course || !content) return NextResponse.json({ error: "Not found" }, { status: 404 });

  const lessonProgress = db.courseLessonProgress.list(session.id, courseId);
  if (!lessonProgress.some((p) => p.completed)) {
    return NextResponse.json({ error: "No completed lessons" }, { status: 400 });
  }

  const record = db.courseProgress.markReviewed(session.id, courseId);
  if (!record) return NextResponse.json({ error: "Course progress missing" }, { status: 400 });
  const mastery = computeCourseMastery({
    totalLessons: content.lessons.length,
    completedLessons: lessonProgress.filter((p) => p.completed).length,
    lessons: lessonProgress.map((p) => ({
      completed: p.completed,
      notes: p.notes,
      quizCorrect: p.quizCorrect,
      quizTotal: p.quizTotal,
    })),
    reviewCount: record.reviewCount,
  });
  return NextResponse.json({
    reviewCount: record.reviewCount,
    lastReviewedAt: record.lastReviewedAt,
    mastery,
  });
}
