import { dateKey, shiftDateKey } from "./growth.ts";
import { generateId } from "./id.ts";
import { computeActivation7, computeCohortRetention, type CohortActivity, type CohortUser } from "./retention.ts";
import { storage } from "./sqlite.ts";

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
    `SELECT COUNT(*) AS c FROM "User" WHERE stripeSubscriptionId IS NOT NULL AND stripeStatus IN ('active', 'trialing', 'past_due')`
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
    recentEvents: recentAnalyticsEvents(limit),
  };
}

export function isStripeActive(status: string | null): boolean {
  return Boolean(status && STRIPE_ACTIVE.has(status));
}
