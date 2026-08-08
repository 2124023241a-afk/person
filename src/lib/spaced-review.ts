import { dateKey } from "./growth.ts";

export const SPACED_REVIEW_OFFSETS = [1, 3, 7] as const;

export interface CourseReviewDue {
  courseId: string;
  courseTitleEn: string;
  courseTitleZh: string;
  lessonId: string;
  lessonTitleEn: string;
  lessonTitleZh: string;
  dueKey: string;
  dueDays: number;
}

export interface ReviewableLesson {
  courseId: string;
  lessonId: string;
  completedAt: string | null;
}

export interface CourseReviewMeta {
  courseTitleEn: string;
  courseTitleZh: string;
  lessonTitleEn: string;
  lessonTitleZh: string;
}

export function nextReviewDue(completedAt: string, now = new Date()): { offset: number; dueKey: string } | null {
  const completed = new Date(completedAt);
  if (Number.isNaN(completed.getTime())) return null;
  const todayKey = dateKey(now);
  for (const offset of SPACED_REVIEW_OFFSETS) {
    const due = new Date(completed.getFullYear(), completed.getMonth(), completed.getDate() + offset);
    const dueKey = dateKey(due);
    if (dueKey >= todayKey) return { offset, dueKey };
  }
  return null;
}

export function collectCourseReviewsDue(
  lessons: ReviewableLesson[],
  resolveMeta: (courseId: string, lessonId: string) => CourseReviewMeta | null,
  now = new Date()
): CourseReviewDue[] {
  const todayKey = dateKey(now);
  const byCourse = new Map<string, CourseReviewDue>();
  for (const lesson of lessons) {
    if (!lesson.completedAt) continue;
    const due = nextReviewDue(lesson.completedAt, now);
    if (!due) continue;
    const meta = resolveMeta(lesson.courseId, lesson.lessonId);
    if (!meta) continue;
    const existing = byCourse.get(lesson.courseId);
    if (existing && existing.dueKey <= due.dueKey) continue;
    const dueMs = new Date(`${due.dueKey}T00:00:00`).getTime();
    const todayMs = new Date(`${todayKey}T00:00:00`).getTime();
    byCourse.set(lesson.courseId, {
      courseId: lesson.courseId,
      courseTitleEn: meta.courseTitleEn,
      courseTitleZh: meta.courseTitleZh,
      lessonId: lesson.lessonId,
      lessonTitleEn: meta.lessonTitleEn,
      lessonTitleZh: meta.lessonTitleZh,
      dueKey: due.dueKey,
      dueDays: Math.round((dueMs - todayMs) / 86400000),
    });
  }
  return [...byCourse.values()].sort((a, b) => a.dueKey.localeCompare(b.dueKey) || a.courseId.localeCompare(b.courseId));
}
