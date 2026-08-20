import { computeStreak } from "../growth.ts";
import { generateId } from "../id.ts";
import { trackEvent } from "../analytics.ts";
import { sqlite } from "../sqlite.ts";
import { touchGrowthActivity, transaction } from "../assessment-repo.ts";
import type {
  AdminGrowthStoryRecord,
  CoachMessageRecord,
  CourseLessonProgressRecord,
  CourseProgressRecord,
  CoachWeeklyReportContent,
  CoachWeeklyReportRecord,
  CoachWeeklyReportStats,
  GrowthActivityRecord,
  GrowthGoalRecord,
  GrowthReviewRecord,
  GrowthStoryRecord,
  ModerationEventRecord,
  PlanActionProgressRecord,
} from "../db.ts";

type Row = Record<string, unknown>;

function mapCourseProgress(r: Row | undefined): CourseProgressRecord | null {
  if (!r) return null;
  return {
    id: String(r.id),
    userId: String(r.userId),
    courseId: String(r.courseId),
    status: String(r.status) as CourseProgressRecord["status"],
    createdAt: String(r.createdAt),
    updatedAt: String(r.updatedAt),
    completedAt: r.completedAt ? String(r.completedAt) : null,
    baselineRating: r.baselineRating == null ? null : Number(r.baselineRating),
    outcomeRating: r.outcomeRating == null ? null : Number(r.outcomeRating),
    ratingUpdatedAt: r.ratingUpdatedAt ? String(r.ratingUpdatedAt) : null,
    reviewCount: Number(r.reviewCount || 0),
    lastReviewedAt: r.lastReviewedAt ? String(r.lastReviewedAt) : null,
  };
}

function mapCourseLessonProgress(r: Row | undefined): CourseLessonProgressRecord | null {
  if (!r) return null;
  return {
    id: String(r.id),
    userId: String(r.userId),
    courseId: String(r.courseId),
    lessonId: String(r.lessonId),
    completed: Boolean(r.completed),
    completedAt: r.completedAt ? String(r.completedAt) : null,
    updatedAt: String(r.updatedAt),
    notes: r.notes ? String(r.notes) : null,
    xp: Number(r.xp || 0),
    quizCorrect: r.quizCorrect == null ? null : Number(r.quizCorrect),
    quizTotal: r.quizTotal == null ? null : Number(r.quizTotal),
    quizAttempts: r.quizAttempts == null ? null : Number(r.quizAttempts),
    quizUpdatedAt: r.quizUpdatedAt ? String(r.quizUpdatedAt) : null,
  };
}

function mapPlanActionProgress(r: Row | undefined): PlanActionProgressRecord | null {
  if (!r) return null;
  return {
    id: String(r.id),
    userId: String(r.userId),
    phase: String(r.phase),
    actionId: String(r.actionId),
    done: Boolean(r.done),
    doneAt: r.doneAt ? String(r.doneAt) : null,
    updatedAt: String(r.updatedAt),
  };
}

function mapGrowthStory(r: Row | undefined): GrowthStoryRecord | null {
  if (!r) return null;
  return {
    id: String(r.id),
    userId: String(r.userId),
    title: String(r.title),
    content: String(r.content),
    tags: String(r.tags || ""),
    titleEn: r.titleEn ? String(r.titleEn) : null,
    contentEn: r.contentEn ? String(r.contentEn) : null,
    tagsEn: r.tagsEn ? String(r.tagsEn) : null,
    reported: Number(r.reported || 0),
    hidden: Boolean(r.hidden) || r.hidden === 1,
    featured: Boolean(r.featured) || r.featured === 1,
    roleKey: r.roleKey ? String(r.roleKey) : null,
    createdAt: String(r.createdAt),
  };
}

function mapAdminGrowthStory(r: Row | undefined): AdminGrowthStoryRecord | null {
  if (!r) return null;
  const base = mapGrowthStory(r);
  if (!base) return null;
  return {
    ...base,
    lastEvent:
      r.lastAction && r.lastActor && r.lastEventAt
        ? { action: String(r.lastAction) as "hide" | "restore" | "clear", actor: String(r.lastActor), createdAt: String(r.lastEventAt) }
        : null,
    eventCount: Number(r.eventCount || 0),
  };
}

function mapModerationEvent(r: Row | undefined): ModerationEventRecord | null {
  if (!r) return null;
  return {
    id: String(r.id),
    storyId: String(r.storyId),
    action: String(r.action) as "hide" | "restore" | "clear",
    actor: String(r.actor),
    createdAt: String(r.createdAt),
  };
}

function mapGrowthGoal(r: Row | undefined): GrowthGoalRecord | null {
  if (!r) return null;
  return {
    id: String(r.id),
    userId: String(r.userId),
    title: String(r.title),
    status: String(r.status) === "done" ? "done" : "active",
    targetDate: r.targetDate ? String(r.targetDate) : null,
    createdAt: String(r.createdAt),
    updatedAt: String(r.updatedAt),
    completedAt: r.completedAt ? String(r.completedAt) : null,
  };
}

function mapGrowthActivity(r: Row | undefined): GrowthActivityRecord | null {
  if (!r) return null;
  return {
    id: String(r.id),
    userId: String(r.userId),
    day: String(r.day),
    kind: String(r.kind || "growth"),
    createdAt: String(r.createdAt),
  };
}

function mapGrowthReview(r: Row | undefined): GrowthReviewRecord | null {
  if (!r) return null;
  return {
    id: String(r.id),
    userId: String(r.userId),
    weekStart: String(r.weekStart),
    wentWell: String(r.wentWell),
    blockers: String(r.blockers || ""),
    nextFocus: String(r.nextFocus || ""),
    createdAt: String(r.createdAt),
  };
}

function mapCoachMessage(r: Row | undefined): CoachMessageRecord | null {
  if (!r) return null;
  return {
    id: String(r.id),
    userId: String(r.userId),
    role: String(r.role) === "assistant" ? "assistant" : "user",
    content: String(r.content),
    lang: String(r.lang) === "ja" ? "ja" : String(r.lang) === "en" ? "en" : "zh",
    createdAt: String(r.createdAt),
  };
}

function parseLocalized(value: unknown): { en: string; zh: string; ja: string } {
  if (!value || typeof value !== "object") return { en: "", zh: "", ja: "" };
  const item = value as Record<string, unknown>;
  return {
    en: typeof item.en === "string" ? item.en : "",
    zh: typeof item.zh === "string" ? item.zh : "",
    ja: typeof item.ja === "string" ? item.ja : "",
  };
}

function mapCoachWeeklyReport(r: Row | undefined): CoachWeeklyReportRecord | null {
  if (!r) return null;
  let content: CoachWeeklyReportContent = {
    summary: { en: "", zh: "", ja: "" },
    momentum: { en: "", zh: "", ja: "" },
    focus: { en: "", zh: "", ja: "" },
    blockers: { en: "", zh: "", ja: "" },
    nextFocus: { en: "", zh: "", ja: "" },
  };
  let stats: CoachWeeklyReportStats = {
    activeDays: 0,
    goalsDone: 0,
    coursesDone: 0,
    lessonsDone: 0,
    planDone: 0,
    planTotal: 0,
    completion: 0,
    streak: 0,
  };
  try {
    const rawContent = JSON.parse(String(r.contentJson || "{}")) as Partial<CoachWeeklyReportContent>;
    content = {
      summary: parseLocalized(rawContent.summary),
      momentum: parseLocalized(rawContent.momentum),
      focus: parseLocalized(rawContent.focus),
      blockers: parseLocalized(rawContent.blockers),
      nextFocus: parseLocalized(rawContent.nextFocus),
    };
  } catch {
    // Keep the empty fallback for malformed legacy rows.
  }
  try {
    stats = { ...stats, ...(JSON.parse(String(r.statsJson || "{}")) as Partial<CoachWeeklyReportStats>) };
  } catch {
    // Keep the empty fallback for malformed legacy rows.
  }
  return {
    id: String(r.id),
    userId: String(r.userId),
    weekStart: String(r.weekStart),
    content,
    stats,
    createdAt: String(r.createdAt),
    updatedAt: String(r.updatedAt),
  };
}

export function createGrowthRepo() {
  const planActionByPair = sqlite.prepare(
    `SELECT * FROM "PlanActionProgress" WHERE userId = ? AND phase = ? AND actionId = ?`
  );
  const planActionByUser = sqlite.prepare(
    `SELECT * FROM "PlanActionProgress" WHERE userId = ? ORDER BY updatedAt DESC`
  );
  const planActionInsert = sqlite.prepare(
    `INSERT INTO "PlanActionProgress" (id, userId, phase, actionId, done, doneAt, updatedAt) VALUES (?, ?, ?, ?, ?, ?, ?)`
  );
  const planActionUpdate = sqlite.prepare(
    `UPDATE "PlanActionProgress" SET done = ?, doneAt = ?, updatedAt = ? WHERE id = ?`
  );
  const courseProgressByUser = sqlite.prepare(
    `SELECT * FROM "CourseProgress" WHERE userId = ? ORDER BY updatedAt DESC`
  );
  const courseProgressByPair = sqlite.prepare(
    `SELECT * FROM "CourseProgress" WHERE userId = ? AND courseId = ?`
  );
  const courseProgressInsert = sqlite.prepare(
    `INSERT INTO "CourseProgress" (id, userId, courseId, status, createdAt, updatedAt, completedAt, baselineRating, outcomeRating, ratingUpdatedAt, reviewCount, lastReviewedAt) VALUES (?, ?, ?, ?, ?, ?, ?, NULL, NULL, NULL, 0, NULL)`
  );
  const courseProgressUpdate = sqlite.prepare(
    `UPDATE "CourseProgress" SET status = ?, updatedAt = ?, completedAt = ? WHERE id = ?`
  );
  const courseRatingBaselineUpdate = sqlite.prepare(
    `UPDATE "CourseProgress" SET baselineRating = ?, ratingUpdatedAt = ?, updatedAt = ? WHERE userId = ? AND courseId = ?`
  );
  const courseRatingOutcomeUpdate = sqlite.prepare(
    `UPDATE "CourseProgress" SET outcomeRating = ?, ratingUpdatedAt = ?, updatedAt = ? WHERE userId = ? AND courseId = ?`
  );
  const courseReviewUpdate = sqlite.prepare(
    `UPDATE "CourseProgress" SET reviewCount = reviewCount + 1, lastReviewedAt = ?, updatedAt = ? WHERE id = ?`
  );
  const courseLessonByTriple = sqlite.prepare(
    `SELECT * FROM "CourseLessonProgress" WHERE userId = ? AND courseId = ? AND lessonId = ?`
  );
  const courseLessonByUserCourse = sqlite.prepare(
    `SELECT * FROM "CourseLessonProgress" WHERE userId = ? AND courseId = ? ORDER BY updatedAt DESC`
  );
  const courseLessonByUser = sqlite.prepare(
    `SELECT * FROM "CourseLessonProgress" WHERE userId = ? ORDER BY updatedAt DESC`
  );
  const courseLessonInsert = sqlite.prepare(
    `INSERT INTO "CourseLessonProgress" (id, userId, courseId, lessonId, completed, completedAt, updatedAt, notes, xp, quizCorrect, quizTotal, quizAttempts, quizUpdatedAt) VALUES (?, ?, ?, ?, ?, ?, ?, NULL, ?, NULL, NULL, NULL, NULL)`
  );
  const courseLessonUpdate = sqlite.prepare(
    `UPDATE "CourseLessonProgress" SET completed = ?, completedAt = ?, updatedAt = ?, xp = ? WHERE id = ?`
  );
  const courseLessonNotesUpdate = sqlite.prepare(
    `UPDATE "CourseLessonProgress" SET notes = ?, updatedAt = ? WHERE id = ?`
  );
  const courseLessonQuizUpdate = sqlite.prepare(
    `UPDATE "CourseLessonProgress" SET quizCorrect = ?, quizTotal = ?, quizAttempts = ?, quizUpdatedAt = ?, updatedAt = ? WHERE id = ?`
  );
  const growthStoryList = sqlite.prepare(`SELECT * FROM "GrowthStory" WHERE hidden = 0 ORDER BY featured DESC, createdAt DESC LIMIT ? OFFSET ?`);
  const growthStoryListByUser = sqlite.prepare(
    `SELECT * FROM "GrowthStory" WHERE userId = ? ORDER BY createdAt DESC`
  );
  const growthStoryCount = sqlite.prepare(`SELECT COUNT(*) AS c FROM "GrowthStory" WHERE hidden = 0`);
  const growthStoryById = sqlite.prepare(`SELECT * FROM "GrowthStory" WHERE id = ?`);
  const growthStoryReport = sqlite.prepare(`UPDATE "GrowthStory" SET reported = reported + 1 WHERE id = ?`);
  const growthStoryHide = sqlite.prepare(`UPDATE "GrowthStory" SET hidden = 1 WHERE id = ?`);
  const storyReportByPair = sqlite.prepare(`SELECT id FROM "StoryReport" WHERE storyId = ? AND userId = ?`);
  const storyReportInsert = sqlite.prepare(`INSERT INTO "StoryReport" (id, storyId, userId, createdAt) VALUES (?, ?, ?, ?)`);
  const growthStoryInsert = sqlite.prepare(
    `INSERT INTO "GrowthStory" (id, userId, title, content, tags, titleEn, contentEn, tagsEn, roleKey, createdAt) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
  );
  const moderationEventInsert = sqlite.prepare(
    `INSERT INTO "ModerationEvent" (id, storyId, action, actor, createdAt) VALUES (?, ?, ?, ?, ?)`
  );
  const moderationEventsByStory = sqlite.prepare(
    `SELECT * FROM "ModerationEvent" WHERE storyId = ? ORDER BY createdAt DESC, rowid DESC`
  );
  const growthStoryAdminSelect = `
    SELECT g.*,
      (SELECT e.action FROM "ModerationEvent" e WHERE e.storyId = g.id ORDER BY e.createdAt DESC LIMIT 1) AS lastAction,
      (SELECT e.actor FROM "ModerationEvent" e WHERE e.storyId = g.id ORDER BY e.createdAt DESC LIMIT 1) AS lastActor,
      (SELECT e.createdAt FROM "ModerationEvent" e WHERE e.storyId = g.id ORDER BY e.createdAt DESC LIMIT 1) AS lastEventAt,
      (SELECT COUNT(*) FROM "ModerationEvent" e WHERE e.storyId = g.id) AS eventCount
    FROM "GrowthStory" g
  `;
  const growthStoryAdminListAll = sqlite.prepare(`${growthStoryAdminSelect} ORDER BY g.createdAt DESC LIMIT ? OFFSET ?`);
  const growthStoryAdminListReported = sqlite.prepare(`${growthStoryAdminSelect} WHERE g.reported > 0 ORDER BY g.createdAt DESC LIMIT ? OFFSET ?`);
  const growthStoryAdminListHidden = sqlite.prepare(`${growthStoryAdminSelect} WHERE g.hidden = 1 ORDER BY g.createdAt DESC LIMIT ? OFFSET ?`);
  const growthStoryCountAll = sqlite.prepare(`SELECT COUNT(*) AS c FROM "GrowthStory"`);
  const growthStoryCountReported = sqlite.prepare(`SELECT COUNT(*) AS c FROM "GrowthStory" WHERE reported > 0`);
  const growthStoryCountHidden = sqlite.prepare(`SELECT COUNT(*) AS c FROM "GrowthStory" WHERE hidden = 1`);
  const growthStorySetHidden = sqlite.prepare(
    `UPDATE "GrowthStory" SET hidden = ? WHERE id = ?`
  );
  const growthStorySetFeatured = sqlite.prepare(
    `UPDATE "GrowthStory" SET featured = ? WHERE id = ?`
  );
  const growthStoryResetReports = sqlite.prepare(
    `UPDATE "GrowthStory" SET reported = 0, hidden = 0 WHERE id = ?`
  );
  const growthGoalList = sqlite.prepare(
    `SELECT * FROM "GrowthGoal" WHERE userId = ? ORDER BY CASE status WHEN 'active' THEN 0 ELSE 1 END, createdAt DESC`
  );
  const growthGoalById = sqlite.prepare(
    `SELECT * FROM "GrowthGoal" WHERE id = ? AND userId = ?`
  );
  const growthGoalInsert = sqlite.prepare(
    `INSERT INTO "GrowthGoal" (id, userId, title, status, targetDate, createdAt, updatedAt, completedAt) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`
  );
  const growthGoalUpdate = sqlite.prepare(
    `UPDATE "GrowthGoal" SET status = ?, targetDate = ?, updatedAt = ?, completedAt = ? WHERE id = ? AND userId = ?`
  );
  const growthGoalDelete = sqlite.prepare(
    `DELETE FROM "GrowthGoal" WHERE id = ? AND userId = ?`
  );
  const growthActivityByUser = sqlite.prepare(
    `SELECT * FROM "GrowthActivity" WHERE userId = ? ORDER BY day DESC`
  );
  const growthActivityDaysByUser = sqlite.prepare(
    `SELECT day FROM "GrowthActivity" WHERE userId = ?`
  );
  const growthReviewByUser = sqlite.prepare(
    `SELECT * FROM "GrowthReview" WHERE userId = ? ORDER BY weekStart DESC LIMIT 12`
  );
  const growthReviewByWeek = sqlite.prepare(
    `SELECT * FROM "GrowthReview" WHERE userId = ? AND weekStart = ?`
  );
  const growthReviewInsert = sqlite.prepare(
    `INSERT INTO "GrowthReview" (id, userId, weekStart, wentWell, blockers, nextFocus, createdAt) VALUES (?, ?, ?, ?, ?, ?, ?)`
  );
  const growthReviewUpdate = sqlite.prepare(
    `UPDATE "GrowthReview" SET wentWell = ?, blockers = ?, nextFocus = ? WHERE id = ?`
  );
  const coachMessageList = sqlite.prepare(
    `SELECT * FROM "CoachMessage" WHERE userId = ? ORDER BY createdAt DESC, rowid DESC LIMIT ?`
  );
  const coachMessageInsert = sqlite.prepare(
    `INSERT INTO "CoachMessage" (id, userId, role, content, lang, createdAt) VALUES (?, ?, ?, ?, ?, ?)`
  );
  const coachMessageClear = sqlite.prepare(
    `DELETE FROM "CoachMessage" WHERE userId = ?`
  );
  const coachWeeklyByUser = sqlite.prepare(
    `SELECT * FROM "CoachWeeklyReport" WHERE userId = ? ORDER BY weekStart DESC LIMIT ?`
  );
  const coachWeeklyByPair = sqlite.prepare(
    `SELECT * FROM "CoachWeeklyReport" WHERE userId = ? AND weekStart = ?`
  );
  const coachWeeklyUpsert = sqlite.prepare(
    `INSERT INTO "CoachWeeklyReport" (id, userId, weekStart, contentJson, statsJson, createdAt, updatedAt)
     VALUES (?, ?, ?, ?, ?, ?, ?)
     ON CONFLICT ("userId", "weekStart") DO UPDATE SET
       contentJson = excluded.contentJson,
       statsJson = excluded.statsJson,
       updatedAt = excluded.updatedAt`
  );

  function recordModerationEvent(storyId: string, action: "hide" | "restore" | "clear", actor: string): ModerationEventRecord {
    const id = generateId();
    const createdAt = new Date().toISOString();
    moderationEventInsert.run(id, storyId, action, actor, createdAt);
    return { id, storyId, action, actor, createdAt };
  }

  return {
    courseProgress: {
      list(userId: string) {
        return (courseProgressByUser.all(userId) as Row[]).map((r) => mapCourseProgress(r) as CourseProgressRecord);
      },
      upsert(userId: string, courseId: string, status: CourseProgressRecord["status"]) {
        const existing = mapCourseProgress(courseProgressByPair.get(userId, courseId) as Row | undefined);
        const now = new Date().toISOString();
        const completedAt = status === "done" ? now : null;
        if (existing) {
          const changed = existing.status !== status;
          courseProgressUpdate.run(status, now, completedAt, existing.id);
          if (changed) touchGrowthActivity(userId, new Date(now));
          if (changed && status === "in-progress") trackEvent("course_started", { userId, meta: { courseId } });
          if (status === "done") trackEvent("course_completed", { userId, meta: { courseId } });
          return { ...existing, status, updatedAt: now, completedAt };
        }
        const id = generateId();
        courseProgressInsert.run(id, userId, courseId, status, now, now, completedAt);
        touchGrowthActivity(userId, new Date(now));
        if (status === "in-progress") trackEvent("course_started", { userId, meta: { courseId } });
        if (status === "done") trackEvent("course_completed", { userId, meta: { courseId } });
        return { id, userId, courseId, status, createdAt: now, updatedAt: now, completedAt, baselineRating: null, outcomeRating: null, ratingUpdatedAt: null, reviewCount: 0, lastReviewedAt: null };
      },
      setRating(userId: string, courseId: string, kind: "baseline" | "outcome", value: number) {
        const clamped = Math.max(1, Math.min(5, Math.round(value)));
        const now = new Date().toISOString();
        if (!mapCourseProgress(courseProgressByPair.get(userId, courseId) as Row | undefined)) {
          this.upsert(userId, courseId, "saved");
        }
        if (kind === "baseline") {
          courseRatingBaselineUpdate.run(clamped, now, now, userId, courseId);
        } else {
          courseRatingOutcomeUpdate.run(clamped, now, now, userId, courseId);
        }
        trackEvent("course_rating", { userId, meta: { courseId, kind, value: clamped } });
        return mapCourseProgress(courseProgressByPair.get(userId, courseId) as Row | undefined);
      },
      markReviewed(userId: string, courseId: string) {
        const existing = mapCourseProgress(courseProgressByPair.get(userId, courseId) as Row | undefined);
        if (!existing) return null;
        const now = new Date().toISOString();
        courseReviewUpdate.run(now, now, existing.id);
        trackEvent("course_reviewed", { userId, meta: { courseId } });
        return mapCourseProgress(courseProgressByPair.get(userId, courseId) as Row | undefined);
      },
    },
    courseLessonProgress: {
      list(userId: string, courseId: string) {
        return (courseLessonByUserCourse.all(userId, courseId) as Row[])
          .map((r) => mapCourseLessonProgress(r) as CourseLessonProgressRecord)
          .filter((p) => p.courseId === courseId);
      },
      listAll(userId: string) {
        return (courseLessonByUser.all(userId) as Row[]).map((r) => mapCourseLessonProgress(r) as CourseLessonProgressRecord);
      },
      set(userId: string, courseId: string, lessonId: string, completed: boolean, xp = 0) {
        const existing = mapCourseLessonProgress(courseLessonByTriple.get(userId, courseId, lessonId) as Row | undefined);
        const now = new Date().toISOString();
        const completedAt = completed ? now : null;
        if (existing) {
          courseLessonUpdate.run(completed ? 1 : 0, completedAt, now, xp, existing.id);
          if (completed) trackEvent("lesson_completed", { userId, meta: { courseId, lessonId } });
          return { ...existing, completed, completedAt, updatedAt: now, xp: completed ? xp : 0 };
        }
        const id = generateId();
        courseLessonInsert.run(id, userId, courseId, lessonId, completed ? 1 : 0, completedAt, now, completed ? xp : 0);
        if (completed) trackEvent("lesson_completed", { userId, meta: { courseId, lessonId } });
        return { id, userId, courseId, lessonId, completed, completedAt, updatedAt: now, notes: null, xp: completed ? xp : 0, quizCorrect: null, quizTotal: null, quizAttempts: null, quizUpdatedAt: null };
      },
      setNotes(userId: string, courseId: string, lessonId: string, notes: string) {
        const existing = mapCourseLessonProgress(courseLessonByTriple.get(userId, courseId, lessonId) as Row | undefined);
        const now = new Date().toISOString();
        if (existing) {
          courseLessonNotesUpdate.run(notes, now, existing.id);
          return { ...existing, notes, updatedAt: now };
        }
        const id = generateId();
        courseLessonInsert.run(id, userId, courseId, lessonId, 0, null, now, 0);
        courseLessonNotesUpdate.run(notes, now, id);
        return { id, userId, courseId, lessonId, completed: false, completedAt: null, updatedAt: now, notes, xp: 0, quizCorrect: null, quizTotal: null, quizAttempts: null, quizUpdatedAt: null };
      },
      setQuizResult(userId: string, courseId: string, lessonId: string, correct: number, total: number, attempts: number) {
        const existing = mapCourseLessonProgress(courseLessonByTriple.get(userId, courseId, lessonId) as Row | undefined);
        const now = new Date().toISOString();
        if (existing) {
          courseLessonQuizUpdate.run(correct, total, attempts, now, now, existing.id);
          trackEvent("lesson_quiz", { userId, meta: { courseId, lessonId, correct, total, attempts } });
          return { ...existing, quizCorrect: correct, quizTotal: total, quizAttempts: attempts, quizUpdatedAt: now, updatedAt: now };
        }
        const id = generateId();
        courseLessonInsert.run(id, userId, courseId, lessonId, 0, null, now, 0);
        courseLessonQuizUpdate.run(correct, total, attempts, now, now, id);
        trackEvent("lesson_quiz", { userId, meta: { courseId, lessonId, correct, total, attempts } });
        return { id, userId, courseId, lessonId, completed: false, completedAt: null, updatedAt: now, notes: null, xp: 0, quizCorrect: correct, quizTotal: total, quizAttempts: attempts, quizUpdatedAt: now };
      },
    },
    growthGoals: {
      list(userId: string) {
        return (growthGoalList.all(userId) as Row[]).map((r) => mapGrowthGoal(r) as GrowthGoalRecord);
      },
      create(userId: string, title: string, targetDate: string | null) {
        const id = generateId();
        const now = new Date().toISOString();
        growthGoalInsert.run(id, userId, title, "active", targetDate, now, now, null);
        touchGrowthActivity(userId, new Date(now));
        return { id, userId, title, status: "active" as const, targetDate, createdAt: now, updatedAt: now, completedAt: null };
      },
      setStatus(userId: string, id: string, status: "active" | "done") {
        const existing = mapGrowthGoal(growthGoalById.get(id, userId) as Row | undefined);
        if (!existing) return null;
        const now = new Date().toISOString();
        const completedAt = status === "done" ? now : null;
        growthGoalUpdate.run(status, existing.targetDate, now, completedAt, id, userId);
        if (status !== existing.status) touchGrowthActivity(userId, new Date(now));
        return { ...existing, status, updatedAt: now, completedAt };
      },
      remove(userId: string, id: string) {
        const result = growthGoalDelete.run(id, userId);
        return result.changes > 0;
      },
    },
    growthActivities: {
      list(userId: string) {
        return (growthActivityByUser.all(userId) as Row[]).map((r) => mapGrowthActivity(r) as GrowthActivityRecord);
      },
      days(userId: string) {
        return (growthActivityDaysByUser.all(userId) as Row[]).map((r) => String(r.day));
      },
      streak(userId: string, now = new Date()) {
        return computeStreak(this.days(userId), now);
      },
      touch(userId: string, at = new Date()) {
        touchGrowthActivity(userId, at);
      },
    },
    growthReviews: {
      list(userId: string) {
        return (growthReviewByUser.all(userId) as Row[]).map((r) => mapGrowthReview(r) as GrowthReviewRecord);
      },
      save(userId: string, weekStart: string, wentWell: string, blockers: string, nextFocus: string) {
        const existing = mapGrowthReview(growthReviewByWeek.get(userId, weekStart) as Row | undefined);
        const now = new Date().toISOString();
        if (existing) {
          growthReviewUpdate.run(wentWell, blockers, nextFocus, existing.id);
          touchGrowthActivity(userId, new Date(now));
          return { ...existing, wentWell, blockers, nextFocus };
        }
        const id = generateId();
        growthReviewInsert.run(id, userId, weekStart, wentWell, blockers, nextFocus, now);
        touchGrowthActivity(userId, new Date(now));
        return { id, userId, weekStart, wentWell, blockers, nextFocus, createdAt: now };
      },
    },
    coachMessages: {
      list(userId: string, limit = 20) {
        const rows = (coachMessageList.all(userId, limit) as Row[]).reverse();
        return rows.map((r) => mapCoachMessage(r) as CoachMessageRecord);
      },
      add(userId: string, role: "user" | "assistant", content: string, lang: "zh" | "en" | "ja") {
        const id = generateId();
        const createdAt = new Date().toISOString();
        coachMessageInsert.run(id, userId, role, content, lang, createdAt);
        return { id, userId, role, content, lang, createdAt };
      },
      clear(userId: string) {
        coachMessageClear.run(userId);
      },
    },
    coachWeeklyReports: {
      list(userId: string, limit = 12) {
        return (coachWeeklyByUser.all(userId, limit) as Row[])
          .map((r) => mapCoachWeeklyReport(r) as CoachWeeklyReportRecord);
      },
      find(userId: string, weekStart: string) {
        return mapCoachWeeklyReport(coachWeeklyByPair.get(userId, weekStart) as Row | undefined);
      },
      upsert(
        userId: string,
        weekStart: string,
        content: CoachWeeklyReportContent,
        stats: CoachWeeklyReportStats
      ): CoachWeeklyReportRecord {
        const existing = mapCoachWeeklyReport(coachWeeklyByPair.get(userId, weekStart) as Row | undefined);
        const now = new Date().toISOString();
        const id = existing?.id ?? generateId();
        coachWeeklyUpsert.run(
          id,
          userId,
          weekStart,
          JSON.stringify(content),
          JSON.stringify(stats),
          existing?.createdAt ?? now,
          now
        );
        return mapCoachWeeklyReport(coachWeeklyByPair.get(userId, weekStart) as Row | undefined) as CoachWeeklyReportRecord;
      },
    },
    planActions: {
      list(userId: string) {
        return (planActionByUser.all(userId) as Row[]).map((r) => mapPlanActionProgress(r) as PlanActionProgressRecord);
      },
      set(userId: string, phase: string, actionId: string, done: boolean) {
        const existing = mapPlanActionProgress(planActionByPair.get(userId, phase, actionId) as Row | undefined);
        const now = new Date().toISOString();
        const doneAt = done ? now : null;
        if (existing) {
          planActionUpdate.run(done ? 1 : 0, doneAt, now, existing.id);
          return { ...existing, done, doneAt, updatedAt: now };
        }
        const id = generateId();
        planActionInsert.run(id, userId, phase, actionId, done ? 1 : 0, doneAt, now);
        return { id, userId, phase, actionId, done, doneAt, updatedAt: now };
      },
    },
    growthStories: {
      list(limit = 50, offset = 0) {
        return (growthStoryList.all(limit, offset) as Row[]).map((r) => mapGrowthStory(r) as GrowthStoryRecord);
      },
      listByUser(userId: string) {
        return (growthStoryListByUser.all(userId) as Row[]).map((r) => mapGrowthStory(r) as GrowthStoryRecord);
      },
      count() {
        return (growthStoryCount.get() as Row).c as number;
      },
      adminList(limit = 50, offset = 0, view: "all" | "reported" | "hidden" = "all") {
        const rows =
          view === "reported" ? growthStoryAdminListReported.all(limit, offset) :
          view === "hidden" ? growthStoryAdminListHidden.all(limit, offset) :
          growthStoryAdminListAll.all(limit, offset);
        return (rows as Row[]).map((r) => mapAdminGrowthStory(r) as AdminGrowthStoryRecord);
      },
      countAll() {
        return (growthStoryCountAll.get() as Row).c as number;
      },
      counts() {
        return {
          all: (growthStoryCountAll.get() as Row).c as number,
          reported: (growthStoryCountReported.get() as Row).c as number,
          hidden: (growthStoryCountHidden.get() as Row).c as number,
        };
      },
      setHidden(id: string, hidden: boolean, actor?: string) {
        const story = mapGrowthStory(growthStoryById.get(id) as Row | undefined);
        if (!story) return null;
        transaction(() => {
          growthStorySetHidden.run(hidden ? 1 : 0, id);
          if (actor) recordModerationEvent(id, hidden ? "hide" : "restore", actor);
        });
        return { ...story, hidden };
      },
      setFeatured(id: string, featured: boolean) {
        const story = mapGrowthStory(growthStoryById.get(id) as Row | undefined);
        if (!story) return null;
        growthStorySetFeatured.run(featured ? 1 : 0, id);
        return { ...story, featured };
      },
      resetReports(id: string, actor?: string) {
        const story = mapGrowthStory(growthStoryById.get(id) as Row | undefined);
        if (!story) return null;
        transaction(() => {
          growthStoryResetReports.run(id);
          if (actor) recordModerationEvent(id, "clear", actor);
        });
        return { ...story, reported: 0, hidden: false };
      },
      report(id: string, userId: string) {
        const story = mapGrowthStory(growthStoryById.get(id) as Row | undefined);
        if (!story) return null;
        const existing = storyReportByPair.get(id, userId) as Row | undefined;
        if (existing) return { ...story, reported: story.reported, hidden: story.hidden, alreadyReported: true };
        const next = story.reported + 1;
        growthStoryReport.run(id);
        if (next >= 3) growthStoryHide.run(id);
        storyReportInsert.run(generateId(), id, userId, new Date().toISOString());
        return { ...story, reported: next, hidden: next >= 3, alreadyReported: false };
      },
      create(input: { userId: string; title: string; content: string; tags: string; titleEn?: string; contentEn?: string; tagsEn?: string; roleKey?: string }) {
        const id = generateId();
        const now = new Date().toISOString();
        growthStoryInsert.run(
          id,
          input.userId,
          input.title,
          input.content,
          input.tags,
          input.titleEn || null,
          input.contentEn || null,
          input.tagsEn || null,
          input.roleKey || null,
          now
        );
        touchGrowthActivity(input.userId, new Date(now));
        trackEvent("story_created", { userId: input.userId });
        return {
          id,
          userId: input.userId,
          title: input.title,
          content: input.content,
          tags: input.tags,
          titleEn: input.titleEn || null,
          contentEn: input.contentEn || null,
          tagsEn: input.tagsEn || null,
        reported: 0,
        hidden: false,
        featured: false,
        roleKey: input.roleKey || null,
          createdAt: now,
        };
      },
    },
    moderationEvents: {
      listByStory(storyId: string) {
        return (moderationEventsByStory.all(storyId) as Row[]).map((r) => mapModerationEvent(r) as ModerationEventRecord);
      },
      record(storyId: string, action: "hide" | "restore" | "clear", actor: string) {
        return recordModerationEvent(storyId, action, actor);
      },
    },
  };
}
