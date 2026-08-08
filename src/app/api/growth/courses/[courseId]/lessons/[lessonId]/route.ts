import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { db, effectivePlan } from "@/lib/db";
import { getCourseContent } from "@/lib/course-content";

export async function POST(
  req: Request,
  context: RouteContext<"/api/growth/courses/[courseId]/lessons/[lessonId]">
) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { courseId, lessonId } = await context.params;
  const content = getCourseContent(courseId);
  if (!content || !content.lessons.some((lesson) => lesson.id === lessonId)) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  const user = db.users.findById(session.id);
  const effective = effectivePlan(user);
  if (effective.plan !== "pro" && lessonId !== content.lessons[0].id) {
    return NextResponse.json({ error: "Pro lesson" }, { status: 403 });
  }

  const body = await req.json().catch(() => null);
  const quizCorrect = body?.quizCorrect;
  const quizTotal = body?.quizTotal;
  const quizAttempts = body?.quizAttempts;
  if (Number.isInteger(quizCorrect) && Number.isInteger(quizTotal) && quizTotal > 0 && Number.isInteger(quizAttempts) && quizAttempts >= 1) {
    const record = db.courseLessonProgress.setQuizResult(session.id, courseId, lessonId, quizCorrect, quizTotal, quizAttempts);
    return NextResponse.json({
      quiz: {
        correct: record.quizCorrect,
        total: record.quizTotal,
        attempts: record.quizAttempts,
        updatedAt: record.quizUpdatedAt,
      },
    });
  }
  const completed = body?.completed === true;
  const lesson = content.lessons.find((l) => l.id === lessonId);
  const xp = lesson?.type === "checkpoint" ? 20 : 10;
  db.courseLessonProgress.set(session.id, courseId, lessonId, completed, completed ? xp : 0);
  db.growthActivities.touch(session.id);

  const progress = db.courseLessonProgress.list(session.id, courseId);
  const completedIds = progress.filter((p) => p.completed).map((p) => p.lessonId);
  const allDone = content.lessons.every((lesson) => completedIds.includes(lesson.id));
  const anyDone = completedIds.length > 0;
  const courseStatus = allDone ? "done" : anyDone ? "in-progress" : "saved";
  db.courseProgress.upsert(session.id, courseId, courseStatus);

  return NextResponse.json({ completedLessons: completedIds, courseStatus });
}

export async function PATCH(
  req: Request,
  context: RouteContext<"/api/growth/courses/[courseId]/lessons/[lessonId]">
) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { courseId, lessonId } = await context.params;
  const content = getCourseContent(courseId);
  if (!content || !content.lessons.some((lesson) => lesson.id === lessonId)) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  const user = db.users.findById(session.id);
  const effective = effectivePlan(user);
  if (effective.plan !== "pro" && lessonId !== content.lessons[0].id) {
    return NextResponse.json({ error: "Pro lesson" }, { status: 403 });
  }

  const body = await req.json().catch(() => null);
  const notes = typeof body?.notes === "string" ? body.notes.slice(0, 2000) : "";
  const record = db.courseLessonProgress.setNotes(session.id, courseId, lessonId, notes);
  return NextResponse.json({ notes: record.notes });
}
