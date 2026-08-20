import { dateKey, shiftDateKey } from "./growth.ts";
import { generateId } from "./id.ts";
import { computeActivation7, computeCohortRetention, type CohortActivity, type CohortUser } from "./retention.ts";
import { storage } from "./sqlite.ts";
import { getCourseContent } from "./course-content.ts";
import { computeCourseMastery } from "./course-mastery.ts";

type Row = Record<string, unknown>;

const STRIPE_ACTIVE = new Set(["active", "trialing", "past_due"]);

export function trackEvent(
  event: string,
  options: { userId?: string | null; path?: string; meta?: Record<string, unknown> } = {}
): void {
  try {
    storage
      .prepare(
        `INSERT INTO "AnalyticsEvent" (id, userId, event, path, meta, createdAt) VALUES (?, ?, ?, ?, ?, ?)`
      )
      .run(
        generateId(),
        options.userId ?? null,
        event.slice(0, 80),
        options.path?.slice(0, 200) ?? null,
        options.meta ? JSON.stringify(options.meta) : null,
        new Date().toISOString()
      );
  } catch {
    // Analytics must never break the request that triggered it.
  }
}

export interface AnalyticsEventRow {
  id: string;
  userId: string | null;
  email: string | null;
  event: string;
  path: string | null;
  meta: Record<string, unknown> | null;
  createdAt: string;
}

export function recentAnalyticsEvents(limit = 100): AnalyticsEventRow[] {
  try {
    const rows = storage
      .prepare(
        `SELECT a.id, a.userId, u.email, a.event, a.path, a.meta, a.createdAt
         FROM "AnalyticsEvent" a
         LEFT JOIN "User" u ON u.id = a.userId
         ORDER BY a.createdAt DESC, a.rowid DESC
         LIMIT ?`
      )
      .all(limit) as Row[];
    return rows.map((r) => {
      let meta: Record<string, unknown> | null = null;
      if (typeof r.meta === "string" && r.meta) {
        try { meta = JSON.parse(r.meta) as Record<string, unknown>; } catch { meta = null; }
      }
      return {
        id: String(r.id),
        userId: r.userId ? String(r.userId) : null,
        email: r.email ? String(r.email) : null,
        event: String(r.event),
        path: r.path ? String(r.path) : null,
        meta,
        createdAt: String(r.createdAt),
      };
    });
  } catch {
    return [];
  }
}

function count(sql: string, params: unknown[] = []): number {
  try {
    return (storage.prepare(sql).get(...params) as Row).c as number;
  } catch {
    return 0;
  }
}

function rows(sql: string, params: unknown[] = []): Row[] {
  try {
    return storage.prepare(sql).all(...params) as Row[];
  } catch {
    return [];
  }
}

export interface AnalyticsSummary {
  totals: {
    users: number;
    coreAssessments: number;
    assessmentStarts: number;
    assessmentCompletions: number;
    abandoned: number;
    activation7: number;
    trials: number;
    stripeActive: number;
    activeToday: number;
    active7: number;
    active30: number;
    events: number;
  };
  funnel: Array<{ key: string; count: number; rate: number }>;
  cohortRetention: Array<{ cohort: string; signups: number; weeks: number[] }>;
  courseStats: Array<{ courseId: string; completed: number }>;
  courseRatings: {
    withBaseline: number;
    withOutcome: number;
    withBoth: number;
    avgDelta: number | null;
    bestCourses: Array<{ courseId: string; avgDelta: number; count: number }>;
  };
  courseMastery: Array<{ courseId: string; avgScore: number; count: number; avgReviewCount: number }>;
  recentEvents: AnalyticsEventRow[];
}

export function analyticsSummary(limit = 100): AnalyticsSummary {
  const users = count(`SELECT COUNT(*) AS c FROM "User"`);
  const coreAssessments = count(`
    SELECT COUNT(DISTINCT userId) AS c FROM (
      SELECT userId FROM "BigFiveAssessment" WHERE completed = 1
      UNION
      SELECT userId FROM "MIAssessment" WHERE completed = 1
      UNION
      SELECT userId FROM "CognitiveAssessment" WHERE completed = 1
      UNION
      SELECT userId FROM "ValuesAssessment" WHERE completed = 1
      UNION
      SELECT userId FROM "EQAssessment" WHERE completed = 1
      UNION
      SELECT userId FROM "CapabilityAssessment" WHERE completed = 1
    )
  `);
  const trials = count(
    `SELECT COUNT(*) AS c FROM "User" WHERE plan = 'pro' AND trialEndsAt IS NOT NULL`
  );
  const stripeActive = count(
    `SELECT COUNT(*) AS c FROM "User"
     WHERE (stripeSubscriptionId IS NOT NULL AND stripeStatus IN ('active', 'trialing', 'past_due'))
        OR (creemSubscriptionId IS NOT NULL AND creemStatus IN ('active', 'trialing', 'past_due'))`
  );
  const today = dateKey(new Date());
  const activeToday = count(
    `SELECT COUNT(DISTINCT userId) AS c FROM "GrowthActivity" WHERE day = ?`,
    [today]
  );
  const active7 = count(
    `SELECT COUNT(DISTINCT userId) AS c FROM "GrowthActivity" WHERE day >= ?`,
    [shiftDateKey(today, -6)]
  );
  const active30 = count(
    `SELECT COUNT(DISTINCT userId) AS c FROM "GrowthActivity" WHERE day >= ?`,
    [shiftDateKey(today, -29)]
  );
  const events = count(`SELECT COUNT(*) AS c FROM "AnalyticsEvent"`);
  const assessmentStarts = count(
    `SELECT COUNT(DISTINCT userId) AS c FROM "AnalyticsEvent" WHERE event = 'page_view' AND path LIKE '/assessment/%/take'`
  );
  const assessmentCompletions = count(
    `SELECT COUNT(DISTINCT userId) AS c FROM "AnalyticsEvent" WHERE event = 'assessment_completed'`
  );

  const firstAssessmentSql = `
    SELECT userId, MIN(createdAt) AS firstAt FROM (
      SELECT userId, createdAt FROM "BigFiveAssessment" WHERE completed = 1
      UNION ALL
      SELECT userId, createdAt FROM "MIAssessment" WHERE completed = 1
      UNION ALL
      SELECT userId, createdAt FROM "CognitiveAssessment" WHERE completed = 1
      UNION ALL
      SELECT userId, createdAt FROM "ValuesAssessment" WHERE completed = 1
      UNION ALL
      SELECT userId, createdAt FROM "EQAssessment" WHERE completed = 1
      UNION ALL
      SELECT userId, createdAt FROM "CapabilityAssessment" WHERE completed = 1
    )
    GROUP BY userId
  `;
  const firstAssessmentAt: Record<string, string> = {};
  for (const row of rows(firstAssessmentSql)) {
    if (row.userId) firstAssessmentAt[String(row.userId)] = String(row.firstAt);
  }
  const cohortUsers: CohortUser[] = rows(`SELECT id, createdAt FROM "User"`).map((r) => ({
    id: String(r.id),
    createdAt: String(r.createdAt),
  }));
  const cohortActivities: CohortActivity[] = rows(`SELECT userId, day FROM "GrowthActivity"`).map((r) => ({
    userId: String(r.userId),
    day: String(r.day),
  }));
  const activation7 = computeActivation7(cohortUsers, firstAssessmentAt);
  const cohortRetention = computeCohortRetention(cohortUsers, cohortActivities);
  const courseStats = rows(
    `SELECT courseId, COUNT(*) AS completed FROM "CourseProgress" WHERE status = 'done' GROUP BY courseId ORDER BY completed DESC LIMIT 20`
  ).map((r) => ({ courseId: String(r.courseId), completed: Number(r.completed) }));

  const ratingRows = rows(
    `SELECT courseId, baselineRating, outcomeRating FROM "CourseProgress" WHERE baselineRating IS NOT NULL OR outcomeRating IS NOT NULL`
  ) as Array<{ courseId: string; baselineRating: number | null; outcomeRating: number | null }>;
  const withBaseline = ratingRows.filter((r) => r.baselineRating != null).length;
  const withOutcome = ratingRows.filter((r) => r.outcomeRating != null).length;
  const withBoth = ratingRows.filter((r) => r.baselineRating != null && r.outcomeRating != null);
  const deltas = withBoth.map((r) => Number(r.outcomeRating) - Number(r.baselineRating));
  const avgDelta = deltas.length
    ? Math.round((deltas.reduce((sum, delta) => sum + delta, 0) / deltas.length) * 10) / 10
    : null;
  const ratingByCourse = new Map<string, { sum: number; count: number }>();
  for (const row of withBoth) {
    const current = ratingByCourse.get(row.courseId) || { sum: 0, count: 0 };
    current.sum += Number(row.outcomeRating) - Number(row.baselineRating);
    current.count += 1;
    ratingByCourse.set(row.courseId, current);
  }
  const bestCourses = [...ratingByCourse.entries()]
    .map(([courseId, value]) => ({
      courseId,
      avgDelta: Math.round((value.sum / value.count) * 10) / 10,
      count: value.count,
    }))
    .sort((a, b) => b.avgDelta - a.avgDelta)
    .slice(0, 5);

  const progressRows = rows(`SELECT userId, courseId, reviewCount FROM "CourseProgress"`) as Array<{
    userId: string;
    courseId: string;
    reviewCount: number;
  }>;
  const masteryByCourse = new Map<string, { sumScore: number; count: number; sumReviews: number }>();
  for (const row of progressRows) {
    const content = getCourseContent(row.courseId);
    if (!content) continue;
    const lessonRows = storage
      .prepare(`SELECT completed, notes, quizCorrect, quizTotal FROM "CourseLessonProgress" WHERE userId = ? AND courseId = ?`)
      .all(String(row.userId), String(row.courseId)) as Array<{
      completed: number;
      notes: string | null;
      quizCorrect: number | null;
      quizTotal: number | null;
    }>;
    const mastery = computeCourseMastery({
      totalLessons: content.lessons.length,
      completedLessons: lessonRows.filter((lesson) => Boolean(lesson.completed)).length,
      lessons: lessonRows.map((lesson) => ({
        completed: Boolean(lesson.completed),
        notes: lesson.notes,
        quizCorrect: lesson.quizCorrect == null ? null : Number(lesson.quizCorrect),
        quizTotal: lesson.quizTotal == null ? null : Number(lesson.quizTotal),
      })),
      reviewCount: Number(row.reviewCount || 0),
    });
    if (mastery.score == null) continue;
    const current = masteryByCourse.get(row.courseId) || { sumScore: 0, count: 0, sumReviews: 0 };
    current.sumScore += mastery.score;
    current.sumReviews += Number(row.reviewCount || 0);
    current.count += 1;
    masteryByCourse.set(row.courseId, current);
  }
  const courseMastery = [...masteryByCourse.entries()]
    .map(([courseId, value]) => ({
      courseId,
      avgScore: Math.round((value.sumScore / value.count) * 10) / 10,
      count: value.count,
      avgReviewCount: Math.round((value.sumReviews / value.count) * 10) / 10,
    }))
    .sort((a, b) => b.avgScore - a.avgScore)
    .slice(0, 10);

  const funnelSteps = [
    { key: "signups", count: users },
    { key: "core_assessment", count: coreAssessments },
    { key: "trial_started", count: trials },
    { key: "stripe_subscribed", count: stripeActive },
  ];
  const funnel = funnelSteps.map((step, i) => ({
    ...step,
    rate: i === 0 ? 100 : users === 0 ? 0 : Math.round((step.count / users) * 100),
  }));

  return {
    totals: {
      users,
      coreAssessments,
      assessmentStarts,
      assessmentCompletions,
      abandoned: Math.max(0, assessmentStarts - assessmentCompletions),
      activation7,
      trials,
      stripeActive,
      activeToday,
      active7,
      active30,
      events,
    },
    funnel,
    cohortRetention,
    courseStats,
    courseRatings: { withBaseline, withOutcome, withBoth: withBoth.length, avgDelta, bestCourses },
    courseMastery,
    recentEvents: recentAnalyticsEvents(limit),
  };
}

export function isStripeActive(status: string | null): boolean {
  return Boolean(status && STRIPE_ACTIVE.has(status));
}
