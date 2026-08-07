import { createHash, randomBytes } from "node:crypto";
import { SCHEMA_SQL } from "./schema.ts";
import { sqlite } from "./sqlite.ts";
import { runMigrations, type Migration } from "./migrations.ts";
import type { BigFiveAssessment, BrainDominanceAssessment, CapabilityAssessment, ChronotypeAssessment, CognitiveAssessment, CognitiveLabAssessment, CriticalThinkingAssessment, DecisionAssessment, DiscAssessment, EQAssessment, FinancialAssessment, InterpersonalAssessment, LearningStyleAssessment, LifestyleAssessment, MIAssessment, MBTIAssessment, QualityReport, ResilienceAssessment, RiskAssessment, SjtAssessment, ValuesAssessment, WellbeingAssessment } from "./api-types.ts";
import { computeStreak, dateKey } from "./growth.ts";
import { computeLifestyleScores } from "./lifestyle-score.ts";
import type { LifestyleInputs } from "./lifestyle-score.ts";
import { computeFinancialScores } from "./financial-score.ts";
import type { FinancialInputs } from "./financial-score.ts";
import type { DecisionScores } from "./decision-score.ts";
import type { CriticalThinkingScores } from "./critical-thinking-score.ts";
import type { DiscScores } from "./disc-score.ts";
import type { SjtScores } from "./sjt-score.ts";
import type { WellbeingScores } from "./wellbeing-score.ts";
import type { InterpersonalScores } from "./interpersonal-score.ts";
import type { RiskScores } from "./risk-score.ts";
import type { CognitiveLabScores } from "./cognitive-lab-score.ts";
import type { ChronotypeScores } from "./chronotype-score.ts";
import type { BrainDominanceScores } from "./brain-dominance-score.ts";
import type { LearningStyleScores } from "./learning-style-score.ts";

// SQLite storage uses the shared node:sqlite connection in src/lib/sqlite.ts.
const MIGRATIONS: Migration[] = [{ id: "001-baseline", up: applyBaseline }];
const appliedMigrations = runMigrations(sqlite, MIGRATIONS);

// Older databases may predate the quality column.
function ensureColumn(table: string, column: string, ddl: string) {
  const cols = sqlite.prepare(`PRAGMA table_info("${table}")`).all() as { name: string }[];
  if (!cols.some((c) => c.name === column)) sqlite.exec(`ALTER TABLE "${table}" ADD COLUMN ${ddl}`);
}

interface TableColumn {
  name: string;
  type: string;
  notnull: number;
  dflt_value: unknown;
  pk: number;
}

// Older databases predate foreign keys. Rebuild affected tables in place so
// deletes cascade and orphaned answers cannot accumulate.
function ensureForeignKey(table: string, fkColumn: string, refTable: string, refColumn: string) {
  const fks = sqlite.prepare(`PRAGMA foreign_key_list("${table}")`).all() as { table: string }[];
  if (fks.some((f) => f.table === refTable)) return;

  const cols = sqlite.prepare(`PRAGMA table_info("${table}")`).all() as TableColumn[];
  const colDefs = cols
    .map((c) => {
      const parts = [`"${c.name}"`, c.type];
      if (c.notnull) parts.push("NOT NULL");
      if (c.dflt_value !== null) parts.push(`DEFAULT ${c.dflt_value}`);
      if (c.pk) parts.push("PRIMARY KEY");
      return parts.join(" ");
    })
    .join(", ");
  const temp = `${table}__fk`;

  const countOf = (t: string) => (sqlite.prepare(`SELECT COUNT(*) AS c FROM "${t}"`).get() as { c: number }).c;
  try {
    sqlite.exec("PRAGMA foreign_keys = OFF");
    sqlite.exec(`DROP TABLE IF EXISTS "${temp}"`);
    sqlite.exec(
      `CREATE TABLE "${temp}" (${colDefs}, FOREIGN KEY ("${fkColumn}") REFERENCES "${refTable}"("${refColumn}") ON DELETE CASCADE)`
    );
    const before = countOf(table);
    sqlite.exec(`INSERT INTO "${temp}" SELECT * FROM "${table}"`);
    const after = countOf(temp);
    if (after !== before) throw new Error(`Migration row-count mismatch for "${table}": ${before} -> ${after}`);
    sqlite.exec(`DROP TABLE "${table}"`);
    sqlite.exec(`ALTER TABLE "${temp}" RENAME TO "${table}"`);
  } finally {
    sqlite.exec("PRAGMA foreign_keys = ON");
  }
}

function applyBaseline() {
  sqlite.exec(SCHEMA_SQL);
  ensureColumn("BigFiveAssessment", "quality", "quality TEXT");
  ensureColumn("MIAssessment", "quality", "quality TEXT");
  ensureColumn("CognitiveAssessment", "quality", "quality TEXT");
  ensureColumn("CognitiveAssessment", "memoryBackwardSpan", "memoryBackwardSpan INTEGER");
  ensureColumn("CognitiveAssessment", "verbalScore", "verbalScore REAL");
  ensureColumn("CognitiveAssessment", "verbalCorrect", "verbalCorrect INTEGER");
  ensureColumn("CognitiveAssessment", "verbalTotal", "verbalTotal INTEGER");
  ensureColumn("CognitiveAssessment", "numericalScore", "numericalScore REAL");
  ensureColumn("CognitiveAssessment", "numericalCorrect", "numericalCorrect INTEGER");
  ensureColumn("CognitiveAssessment", "numericalTotal", "numericalTotal INTEGER");
  ensureColumn("ValuesAssessment", "quality", "quality TEXT");
  ensureColumn("EQAssessment", "quality", "quality TEXT");
  ensureColumn("CapabilityAssessment", "quality", "quality TEXT");
  ensureColumn("User", "plan", "plan TEXT NOT NULL DEFAULT 'free'");
  ensureColumn("User", "trialEndsAt", "trialEndsAt TEXT");
  ensureColumn("User", "stripeCustomerId", "stripeCustomerId TEXT");
  ensureColumn("User", "stripeSubscriptionId", "stripeSubscriptionId TEXT");
  ensureColumn("User", "stripeStatus", "stripeStatus TEXT");
  ensureColumn("User", "referralCode", "referralCode TEXT");
  ensureColumn("User", "referredBy", "referredBy TEXT");
  ensureColumn("User", "normsOptIn", "normsOptIn INTEGER NOT NULL DEFAULT 0");
  ensureColumn("User", "sessionVersion", "sessionVersion INTEGER NOT NULL DEFAULT 0");
  ensureColumn("GrowthStory", "titleEn", "titleEn TEXT");
  ensureColumn("GrowthStory", "contentEn", "contentEn TEXT");
  ensureColumn("GrowthStory", "tagsEn", "tagsEn TEXT");
  ensureColumn("GrowthStory", "reported", "reported INTEGER NOT NULL DEFAULT 0");
  ensureColumn("GrowthStory", "hidden", "hidden INTEGER NOT NULL DEFAULT 0");
  ensureColumn("CourseProgress", "completedAt", "completedAt TEXT");
  ensureColumn("CourseLessonProgress", "notes", "notes TEXT");
  ensureColumn("CourseLessonProgress", "xp", "xp INTEGER NOT NULL DEFAULT 0");
  ensureForeignKey("BigFiveAssessment", "userId", "User", "id");
  ensureForeignKey("BigFiveAnswer", "assessmentId", "BigFiveAssessment", "id");
  ensureForeignKey("MIAssessment", "userId", "User", "id");
  ensureForeignKey("MIAnswer", "assessmentId", "MIAssessment", "id");
  ensureForeignKey("CognitiveAssessment", "userId", "User", "id");
  ensureForeignKey("CognitiveAnswer", "assessmentId", "CognitiveAssessment", "id");
  ensureForeignKey("ValuesAssessment", "userId", "User", "id");
  ensureForeignKey("ValuesAnswer", "assessmentId", "ValuesAssessment", "id");
  ensureForeignKey("EQAssessment", "userId", "User", "id");
  ensureForeignKey("EQAnswer", "assessmentId", "EQAssessment", "id");
  ensureForeignKey("CapabilityAssessment", "userId", "User", "id");
  ensureForeignKey("CapabilityAnswer", "assessmentId", "CapabilityAssessment", "id");
  ensureForeignKey("MBTIAssessment", "userId", "User", "id");
  ensureForeignKey("MBTIAnswer", "assessmentId", "MBTIAssessment", "id");
  ensureForeignKey("ResilienceAssessment", "userId", "User", "id");
  ensureForeignKey("ResilienceAnswer", "assessmentId", "ResilienceAssessment", "id");
  ensureForeignKey("LifestyleAssessment", "userId", "User", "id");
  ensureForeignKey("DecisionAssessment", "userId", "User", "id");
  ensureForeignKey("SjtAssessment", "userId", "User", "id");
  ensureForeignKey("WellbeingAssessment", "userId", "User", "id");
  ensureForeignKey("InterpersonalAssessment", "userId", "User", "id");
  ensureForeignKey("RiskAssessment", "userId", "User", "id");
  ensureForeignKey("CognitiveLabAssessment", "userId", "User", "id");
  ensureForeignKey("ChronotypeAssessment", "userId", "User", "id");
  ensureForeignKey("BrainDominanceAssessment", "userId", "User", "id");
  ensureForeignKey("LearningStyleAssessment", "userId", "User", "id");
  ensureForeignKey("FinancialAssessment", "userId", "User", "id");
  ensureForeignKey("CoachMessage", "userId", "User", "id");
  sqlite.exec(SCHEMA_SQL);
}

export function generateId(): string {
  return crypto.randomUUID();
}

type Row = Record<string, unknown>;

export interface UserRecord {
  id: string;
  name: string;
  email: string;
  plan: "free" | "pro";
  password: string;
  createdAt: string;
  updatedAt: string;
  trialEndsAt: string | null;
  stripeCustomerId: string | null;
  stripeSubscriptionId: string | null;
  stripeStatus: string | null;
  referralCode: string | null;
  referredBy: string | null;
  normsOptIn: boolean;
  sessionVersion: number;
}

interface NewUser {
  name: string;
  email: string;
  password: string;
  createdAt?: string;
  referredBy?: string;
}

export interface AnswerRow {
  id?: string;
  questionId: number;
  dimension: string;
  score: number;
  time?: number;
  [key: string]: unknown;
}

export interface SavedAssessment {
  id: string;
  createdAt: string;
  [key: string]: unknown;
}

interface AssessmentRecordBase {
  id: string;
  userId: string;
  createdAt: string;
  completed: boolean;
  quality: unknown;
}

export interface BigFiveRecord extends AssessmentRecordBase, BigFiveAssessment {
  quality: QualityReport | null;
}

export interface MIRecord extends AssessmentRecordBase, MIAssessment {
  quality: QualityReport | null;
}

export interface CognitiveRecord extends AssessmentRecordBase, CognitiveAssessment {
  quality: QualityReport | null;
}

export interface ValuesRecord extends AssessmentRecordBase, ValuesAssessment {
  quality: QualityReport | null;
}

export interface EQRecord extends AssessmentRecordBase, EQAssessment {
  quality: QualityReport | null;
}

export interface CapabilityRecord extends AssessmentRecordBase, CapabilityAssessment {
  quality: QualityReport | null;
}

export interface MBTIRecord extends AssessmentRecordBase, MBTIAssessment {
  quality: QualityReport | null;
}

export interface ResilienceRecord extends AssessmentRecordBase, ResilienceAssessment {
  quality: QualityReport | null;
}

export interface LifestyleRecord extends AssessmentRecordBase, LifestyleAssessment {
  quality: QualityReport | null;
}

export interface FinancialRecord extends AssessmentRecordBase, FinancialAssessment {
  quality: QualityReport | null;
}

export interface DecisionRecord extends AssessmentRecordBase, DecisionAssessment {
  quality: QualityReport | null;
}

export interface CriticalThinkingRecord extends AssessmentRecordBase, CriticalThinkingAssessment {
  quality: QualityReport | null;
}

export interface DiscRecord extends AssessmentRecordBase, DiscAssessment {
  quality: QualityReport | null;
}

export interface SjtRecord extends AssessmentRecordBase, SjtAssessment {
  quality: QualityReport | null;
}

export interface WellbeingRecord extends AssessmentRecordBase, WellbeingAssessment {
  quality: QualityReport | null;
}

export interface InterpersonalRecord extends AssessmentRecordBase, InterpersonalAssessment {
  quality: QualityReport | null;
}

export interface RiskRecord extends AssessmentRecordBase, RiskAssessment {
  quality: QualityReport | null;
}

export interface CognitiveLabRecord extends AssessmentRecordBase, CognitiveLabAssessment {
  quality: QualityReport | null;
}

export interface ChronotypeRecord extends AssessmentRecordBase, ChronotypeAssessment {
  quality: QualityReport | null;
}

export interface BrainDominanceRecord extends AssessmentRecordBase, BrainDominanceAssessment {
  quality: QualityReport | null;
}

export interface LearningStyleRecord extends AssessmentRecordBase, LearningStyleAssessment {
  quality: QualityReport | null;
}

export interface ShareRecord {
  id: string;
  userId: string;
  token: string;
  createdAt: string;
  expiresAt: string | null;
}

export interface CourseProgressRecord {
  id: string;
  userId: string;
  courseId: string;
  status: "saved" | "in-progress" | "done";
  createdAt: string;
  updatedAt: string;
  completedAt: string | null;
}

export interface CourseLessonProgressRecord {
  id: string;
  userId: string;
  courseId: string;
  lessonId: string;
  completed: boolean;
  completedAt: string | null;
  updatedAt: string;
  notes: string | null;
  xp: number;
}

export interface PlanActionProgressRecord {
  id: string;
  userId: string;
  phase: string;
  actionId: string;
  done: boolean;
  doneAt: string | null;
  updatedAt: string;
}

export interface GrowthStoryRecord {
  id: string;
  userId: string;
  title: string;
  content: string;
  tags: string;
  titleEn: string | null;
  contentEn: string | null;
  tagsEn: string | null;
  reported: number;
  hidden: boolean;
  roleKey: string | null;
  createdAt: string;
}

export interface AdminGrowthStoryRecord extends GrowthStoryRecord {
  lastEvent: { action: "hide" | "restore" | "clear"; actor: string; createdAt: string } | null;
  eventCount: number;
}

export interface ModerationEventRecord {
  id: string;
  storyId: string;
  action: "hide" | "restore" | "clear";
  actor: string;
  createdAt: string;
}

export interface GrowthGoalRecord {
  id: string;
  userId: string;
  title: string;
  status: "active" | "done";
  targetDate: string | null;
  createdAt: string;
  updatedAt: string;
  completedAt: string | null;
}

export interface GrowthActivityRecord {
  id: string;
  userId: string;
  day: string;
  kind: string;
  createdAt: string;
}

export interface GrowthReviewRecord {
  id: string;
  userId: string;
  weekStart: string;
  wentWell: string;
  blockers: string;
  nextFocus: string;
  createdAt: string;
}

export interface CoachMessageRecord {
  id: string;
  userId: string;
  role: "user" | "assistant";
  content: string;
  lang: "zh" | "en" | "ja";
  createdAt: string;
}

interface AssessmentRepo<T extends AssessmentRecordBase> {
  findLatest(userId: string): T | null;
  findAll(userId: string): T[];
  save(assessment: Record<string, unknown>, answers: AnswerRow[]): SavedAssessment;
  update(id: string, changes: Record<string, unknown>): void;
  countAll(): number;
  percentileOf(col: string, value: number): number | null;
}

function bool(v: unknown): boolean {
  return v === 1 || v === true;
}

function toDb(v: unknown): unknown {
  return typeof v === "boolean" ? (v ? 1 : 0) : v;
}

function transaction<T>(fn: () => T): T {
  sqlite.exec("BEGIN IMMEDIATE");
  try {
    const result = fn();
    sqlite.exec("COMMIT");
    return result;
  } catch (err) {
    sqlite.exec("ROLLBACK");
    throw err;
  }
}

function mapAssessment<T extends AssessmentRecordBase>(r: Row | undefined): T | null {
  if (!r) return null;
  const out = { ...r, completed: bool(r.completed) } as unknown as T;
  const base = out as unknown as AssessmentRecordBase;
  if (typeof base.quality === "string" && base.quality) {
    try { base.quality = JSON.parse(base.quality); } catch { base.quality = null; }
  } else if (base.quality === undefined) {
    base.quality = null;
  }
  return out;
}

function createRepo<T extends AssessmentRecordBase>(
  table: string,
  answerTable: string,
  cols: string[],
  answerCols: string[] = []
): AssessmentRepo<T> {
  const insertCols = ["id", "userId", "createdAt", "completed", "quality", ...cols];
  const insert = sqlite.prepare(
    `INSERT INTO "${table}" (${insertCols.map((c) => `"${c}"`).join(", ")}) VALUES (${insertCols.map(() => "?").join(", ")})`
  );
  const answerInsertCols = ["id", "assessmentId", "questionId", "dimension", "score", ...answerCols];
  const insertAnswer = sqlite.prepare(
    `INSERT INTO "${answerTable}" (${answerInsertCols.map((c) => `"${c}"`).join(", ")}) VALUES (${answerInsertCols.map(() => "?").join(", ")})`
  );
  const findLatest = sqlite.prepare(
    `SELECT * FROM "${table}" WHERE userId = ? AND completed = 1 ORDER BY createdAt DESC, rowid DESC LIMIT 1`
  );
  const findAll = sqlite.prepare(
    `SELECT * FROM "${table}" WHERE userId = ? AND completed = 1 ORDER BY createdAt DESC, rowid DESC`
  );

  return {
    findLatest(userId: string) {
      return mapAssessment<T>(findLatest.get(userId) as Row | undefined);
    },
    findAll(userId: string) {
      return (findAll.all(userId) as Row[]).map((r) => mapAssessment<T>(r) as T);
    },
    save(assessment: Record<string, unknown>, answers: AnswerRow[]) {
      const id = typeof assessment.id === "string" ? assessment.id : generateId();
      const createdAt = typeof assessment.createdAt === "string" ? assessment.createdAt : new Date().toISOString();
      const row = [
        id,
        assessment.userId,
        createdAt,
        toDb(assessment.completed ?? false),
        assessment.quality != null ? JSON.stringify(assessment.quality) : null,
        ...cols.map((c) => assessment[c] ?? null),
      ];
      transaction(() => {
        insert.run(...row);
        for (const a of answers) {
          insertAnswer.run(a.id || generateId(), id, a.questionId, a.dimension, a.score, ...answerCols.map((c) => a[c] ?? null));
        }
      });
      if (assessment.completed) touchGrowthActivity(String(assessment.userId), new Date(createdAt));
      return { ...assessment, id, createdAt };
    },
    update(id: string, changes: Record<string, unknown>) {
      const keys = Object.keys(changes).filter((k) => k !== "id");
      if (!keys.length) return;
      const sets = keys.map((k) => `"${k}" = ?`).join(", ");
      const stmt = sqlite.prepare(`UPDATE "${table}" SET ${sets} WHERE id = ?`);
      transaction(() => stmt.run(...keys.map((k) => (k === "quality" ? JSON.stringify(changes[k]) : toDb(changes[k]))), id));
    },
    countAll() {
      return (sqlite.prepare(`SELECT COUNT(*) AS c FROM "${table}" WHERE completed = 1`).get() as Row).c as number;
    },
    percentileOf(col: string, value: number) {
      const total = this.countAll();
      if (total < 2) return null;
      const below = (sqlite.prepare(`SELECT COUNT(*) AS c FROM "${table}" WHERE completed = 1 AND "${col}" < ?`).get(value) as Row).c as number;
      return Math.round((below / total) * 100);
    },
  };
}

const userInsert = sqlite.prepare(
  `INSERT INTO "User" (id, name, email, password, createdAt, updatedAt, referralCode, referredBy) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`
);
const userByEmail = sqlite.prepare(`SELECT * FROM "User" WHERE email = ?`);
const userById = sqlite.prepare(`SELECT * FROM "User" WHERE id = ?`);
const userByReferralCode = sqlite.prepare(`SELECT * FROM "User" WHERE referralCode = ?`);
const userByStripeCustomer = sqlite.prepare(`SELECT * FROM "User" WHERE stripeCustomerId = ?`);
const userSetReferralCode = sqlite.prepare(`UPDATE "User" SET referralCode = ?, updatedAt = ? WHERE id = ?`);
const userReferralCount = sqlite.prepare(`SELECT COUNT(*) AS c FROM "User" WHERE referredBy = ?`);
const userSetNormsOptIn = sqlite.prepare(`UPDATE "User" SET normsOptIn = ?, updatedAt = ? WHERE id = ?`);
const userNormsOptInCount = sqlite.prepare(`SELECT COUNT(*) AS c FROM "User" WHERE normsOptIn = 1`);
const userList = sqlite.prepare(`SELECT * FROM "User" ORDER BY createdAt DESC LIMIT 500`);
const userUpdatePassword = sqlite.prepare(`UPDATE "User" SET password = ?, updatedAt = ? WHERE id = ?`);
const userBumpSessionVersion = sqlite.prepare(
  `UPDATE "User" SET sessionVersion = sessionVersion + 1, updatedAt = ? WHERE id = ?`
);
const userUpdatePlan = sqlite.prepare(`UPDATE "User" SET plan = ?, updatedAt = ? WHERE id = ?`);
const userStartTrial = sqlite.prepare(`UPDATE "User" SET plan = 'pro', trialEndsAt = ?, updatedAt = ? WHERE id = ?`);
const userSetStripe = sqlite.prepare(
  `UPDATE "User" SET stripeCustomerId = ?, stripeSubscriptionId = ?, stripeStatus = ?, updatedAt = ? WHERE id = ?`
);
const userSetSubscription = sqlite.prepare(
  `UPDATE "User" SET plan = ?, stripeSubscriptionId = ?, stripeStatus = ?, trialEndsAt = NULL, updatedAt = ? WHERE id = ?`
);
const resetTokenInsert = sqlite.prepare(
  `INSERT INTO "PasswordResetToken" (id, userId, tokenHash, expiresAt, used, createdAt) VALUES (?, ?, ?, ?, 0, ?)`
);
const resetTokenByHash = sqlite.prepare(
  `SELECT * FROM "PasswordResetToken" WHERE tokenHash = ? AND used = 0 ORDER BY createdAt DESC LIMIT 1`
);
const resetTokenMarkUsed = sqlite.prepare(
  `UPDATE "PasswordResetToken" SET used = 1 WHERE id = ?`
);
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
const shareByToken = sqlite.prepare(`SELECT * FROM "ShareProfile" WHERE token = ?`);
const shareByUser = sqlite.prepare(`SELECT * FROM "ShareProfile" WHERE userId = ? ORDER BY createdAt DESC LIMIT 1`);
const shareInsert = sqlite.prepare(
  `INSERT INTO "ShareProfile" (id, userId, token, createdAt, expiresAt) VALUES (?, ?, ?, ?, ?)`
);
const shareDeleteByUser = sqlite.prepare(`DELETE FROM "ShareProfile" WHERE userId = ?`);
const courseProgressByUser = sqlite.prepare(
  `SELECT * FROM "CourseProgress" WHERE userId = ? ORDER BY updatedAt DESC`
);
const courseProgressByPair = sqlite.prepare(
  `SELECT * FROM "CourseProgress" WHERE userId = ? AND courseId = ?`
);
const courseProgressInsert = sqlite.prepare(
  `INSERT INTO "CourseProgress" (id, userId, courseId, status, createdAt, updatedAt, completedAt) VALUES (?, ?, ?, ?, ?, ?, ?)`
);
const courseProgressUpdate = sqlite.prepare(
  `UPDATE "CourseProgress" SET status = ?, updatedAt = ?, completedAt = ? WHERE id = ?`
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
  `INSERT INTO "CourseLessonProgress" (id, userId, courseId, lessonId, completed, completedAt, updatedAt, notes, xp) VALUES (?, ?, ?, ?, ?, ?, ?, NULL, ?)`
);
const courseLessonUpdate = sqlite.prepare(
  `UPDATE "CourseLessonProgress" SET completed = ?, completedAt = ?, updatedAt = ?, xp = ? WHERE id = ?`
);
const courseLessonNotesUpdate = sqlite.prepare(
  `UPDATE "CourseLessonProgress" SET notes = ?, updatedAt = ? WHERE id = ?`
);
const growthStoryList = sqlite.prepare(`SELECT * FROM "GrowthStory" WHERE hidden = 0 ORDER BY createdAt DESC LIMIT ? OFFSET ?`);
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
const growthActivityByPair = sqlite.prepare(
  `SELECT id FROM "GrowthActivity" WHERE userId = ? AND day = ?`
);
const growthActivityInsert = sqlite.prepare(
  `INSERT OR IGNORE INTO "GrowthActivity" (id, userId, day, kind, createdAt) VALUES (?, ?, ?, ?, ?)`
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
const lifestyleLatest = sqlite.prepare(
  `SELECT * FROM "LifestyleAssessment" WHERE userId = ? AND completed = 1 ORDER BY createdAt DESC, rowid DESC LIMIT 1`
);
const lifestyleAll = sqlite.prepare(
  `SELECT * FROM "LifestyleAssessment" WHERE userId = ? AND completed = 1 ORDER BY createdAt DESC, rowid DESC`
);
const lifestyleInsert = sqlite.prepare(
  `INSERT INTO "LifestyleAssessment" (id, userId, createdAt, completed, quality, sleepHours, sleepQuality, sleepRegular, exerciseDays, moderateMinutes, vigorousMinutes, stepsPerDay, sedentaryHours, stressDays, recoveryQuality, restBreaks, energyAfterWork, workHours, screenHours, pressureLevel, sleepScore, activityScore, recoveryScore, loadScore, energyIndex, metMinutes) VALUES (?, ?, ?, 1, NULL, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
);
const financialLatest = sqlite.prepare(
  `SELECT * FROM "FinancialAssessment" WHERE userId = ? AND completed = 1 ORDER BY createdAt DESC, rowid DESC LIMIT 1`
);
const financialAll = sqlite.prepare(
  `SELECT * FROM "FinancialAssessment" WHERE userId = ? AND completed = 1 ORDER BY createdAt DESC, rowid DESC`
);
const financialInsert = sqlite.prepare(
  `INSERT INTO "FinancialAssessment" (id, userId, createdAt, completed, quality, emergencyFundMonths, savingsRatePercent, debtToIncomePercent, monthlySurplusPercent, incomeStability, budgetTracking, insuranceCoverage, contingencyPlan, financialStress, investmentDiversification, longTermPlan, retirementPlanning, bufferScore, cashflowScore, protectionScore, progressScore, financialHealthIndex) VALUES (?, ?, ?, 1, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
);
const decisionLatest = sqlite.prepare(
  `SELECT * FROM "DecisionAssessment" WHERE userId = ? AND completed = 1 ORDER BY createdAt DESC, rowid DESC LIMIT 1`
);
const decisionAll = sqlite.prepare(
  `SELECT * FROM "DecisionAssessment" WHERE userId = ? AND completed = 1 ORDER BY createdAt DESC, rowid DESC`
);
const decisionInsert = sqlite.prepare(
  `INSERT INTO "DecisionAssessment" (id, userId, createdAt, completed, quality, correct, total, accuracy, avgConfidence, calibrationScore, overconfidence, patientChoices, totalChoices, timePreferenceScore, decisionIndex) VALUES (?, ?, ?, 1, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
);
const criticalThinkingLatest = sqlite.prepare(
  `SELECT * FROM "CriticalThinkingAssessment" WHERE userId = ? AND completed = 1 ORDER BY createdAt DESC, rowid DESC LIMIT 1`
);
const criticalThinkingAll = sqlite.prepare(
  `SELECT * FROM "CriticalThinkingAssessment" WHERE userId = ? AND completed = 1 ORDER BY createdAt DESC, rowid DESC`
);
const criticalThinkingInsert = sqlite.prepare(
  `INSERT INTO "CriticalThinkingAssessment" (id, userId, createdAt, completed, quality, correct, total, overallScore, assumptions, deductions, inferences, arguments) VALUES (?, ?, ?, 1, ?, ?, ?, ?, ?, ?, ?, ?)`
);
const discLatest = sqlite.prepare(
  `SELECT * FROM "DiscAssessment" WHERE userId = ? AND completed = 1 ORDER BY createdAt DESC, rowid DESC LIMIT 1`
);
const discAll = sqlite.prepare(
  `SELECT * FROM "DiscAssessment" WHERE userId = ? AND completed = 1 ORDER BY createdAt DESC, rowid DESC`
);
const discInsert = sqlite.prepare(
  `INSERT INTO "DiscAssessment" (id, userId, createdAt, completed, quality, d, i, s, c, dominant, secondary, balance) VALUES (?, ?, ?, 1, ?, ?, ?, ?, ?, ?, ?, ?)`
);
const sjtLatest = sqlite.prepare(
  `SELECT * FROM "SjtAssessment" WHERE userId = ? AND completed = 1 ORDER BY createdAt DESC, rowid DESC LIMIT 1`
);
const sjtAll = sqlite.prepare(
  `SELECT * FROM "SjtAssessment" WHERE userId = ? AND completed = 1 ORDER BY createdAt DESC, rowid DESC`
);
const sjtInsert = sqlite.prepare(
  `INSERT INTO "SjtAssessment" (id, userId, createdAt, completed, quality, overallScore, communicationScore, conflictScore, executionScore, collaborationScore, customerScore, delegationScore) VALUES (?, ?, ?, 1, ?, ?, ?, ?, ?, ?, ?, ?)`
);
const wellbeingLatest = sqlite.prepare(
  `SELECT * FROM "WellbeingAssessment" WHERE userId = ? AND completed = 1 ORDER BY createdAt DESC, rowid DESC LIMIT 1`
);
const wellbeingAll = sqlite.prepare(
  `SELECT * FROM "WellbeingAssessment" WHERE userId = ? AND completed = 1 ORDER BY createdAt DESC, rowid DESC`
);
const wellbeingInsert = sqlite.prepare(
  `INSERT INTO "WellbeingAssessment" (id, userId, createdAt, completed, quality, stressRaw, stressScore, satisfactionRaw, satisfactionScore, meaningRaw, meaningScore, positiveAffect, negativeAffect, emotionalBalance, wellbeingIndex) VALUES (?, ?, ?, 1, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
);
const interpersonalLatest = sqlite.prepare(
  `SELECT * FROM "InterpersonalAssessment" WHERE userId = ? AND completed = 1 ORDER BY createdAt DESC, rowid DESC LIMIT 1`
);
const interpersonalAll = sqlite.prepare(
  `SELECT * FROM "InterpersonalAssessment" WHERE userId = ? AND completed = 1 ORDER BY createdAt DESC, rowid DESC`
);
const interpersonalInsert = sqlite.prepare(
  `INSERT INTO "InterpersonalAssessment" (id, userId, createdAt, completed, quality, empathyPerspectiveTaking, empathyEmpathicConcern, empathyPersonalDistress, empathyFantasy, empathyBalance, conflictCompeting, conflictCollaborating, conflictCompromising, conflictAvoiding, conflictAccommodating, dominantStyle, secondaryStyle, styleBalance) VALUES (?, ?, ?, 1, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
);
const riskLatest = sqlite.prepare(
  `SELECT * FROM "RiskAssessment" WHERE userId = ? AND completed = 1 ORDER BY createdAt DESC, rowid DESC LIMIT 1`
);
const riskAll = sqlite.prepare(
  `SELECT * FROM "RiskAssessment" WHERE userId = ? AND completed = 1 ORDER BY createdAt DESC, rowid DESC`
);
const riskInsert = sqlite.prepare(
  `INSERT INTO "RiskAssessment" (id, userId, createdAt, completed, quality, financialScore, healthScore, recreationalScore, socialScore, ethicalScore, overallScore) VALUES (?, ?, ?, 1, ?, ?, ?, ?, ?, ?, ?)`
);
const cognitiveLabLatest = sqlite.prepare(
  `SELECT * FROM "CognitiveLabAssessment" WHERE userId = ? AND completed = 1 ORDER BY createdAt DESC, rowid DESC LIMIT 1`
);
const cognitiveLabAll = sqlite.prepare(
  `SELECT * FROM "CognitiveLabAssessment" WHERE userId = ? AND completed = 1 ORDER BY createdAt DESC, rowid DESC`
);
const cognitiveLabInsert = sqlite.prepare(
  `INSERT INTO "CognitiveLabAssessment" (id, userId, createdAt, completed, quality, stroopAccuracy, stroopScore, sartCommission, sartOmission, sartScore, reasoningAccuracy, reasoningScore, overallScore) VALUES (?, ?, ?, 1, NULL, ?, ?, ?, ?, ?, ?, ?, ?)`
);
const chronotypeLatest = sqlite.prepare(
  `SELECT * FROM "ChronotypeAssessment" WHERE userId = ? AND completed = 1 ORDER BY createdAt DESC, rowid DESC LIMIT 1`
);
const chronotypeAll = sqlite.prepare(
  `SELECT * FROM "ChronotypeAssessment" WHERE userId = ? AND completed = 1 ORDER BY createdAt DESC, rowid DESC`
);
const chronotypeInsert = sqlite.prepare(
  `INSERT INTO "ChronotypeAssessment" (id, userId, createdAt, completed, quality, score, type) VALUES (?, ?, ?, 1, ?, ?, ?)`
);
const brainDominanceLatest = sqlite.prepare(
  `SELECT * FROM "BrainDominanceAssessment" WHERE userId = ? AND completed = 1 ORDER BY createdAt DESC, rowid DESC LIMIT 1`
);
const brainDominanceAll = sqlite.prepare(
  `SELECT * FROM "BrainDominanceAssessment" WHERE userId = ? AND completed = 1 ORDER BY createdAt DESC, rowid DESC`
);
const brainDominanceInsert = sqlite.prepare(
  `INSERT INTO "BrainDominanceAssessment" (id, userId, createdAt, completed, quality, leftScore, rightScore, type) VALUES (?, ?, ?, 1, ?, ?, ?, ?)`
);
const learningStyleLatest = sqlite.prepare(
  `SELECT * FROM "LearningStyleAssessment" WHERE userId = ? AND completed = 1 ORDER BY createdAt DESC, rowid DESC LIMIT 1`
);
const learningStyleAll = sqlite.prepare(
  `SELECT * FROM "LearningStyleAssessment" WHERE userId = ? AND completed = 1 ORDER BY createdAt DESC, rowid DESC`
);
const learningStyleInsert = sqlite.prepare(
  `INSERT INTO "LearningStyleAssessment" (id, userId, createdAt, completed, quality, visualScore, auditoryScore, kinestheticScore, type) VALUES (?, ?, ?, 1, ?, ?, ?, ?, ?)`
);

function touchGrowthActivity(userId: string, at = new Date()): void {
  const day = dateKey(at);
  const existing = growthActivityByPair.get(userId, day) as Row | undefined;
  if (existing) return;
  growthActivityInsert.run(generateId(), userId, day, "growth", at.toISOString());
}

function mapUser(r: Row | undefined): UserRecord | null {
  if (!r) return null;
  return {
    id: String(r.id),
    name: String(r.name),
    email: String(r.email),
    plan: String(r.plan || "free") === "pro" ? "pro" : "free",
    password: String(r.password),
    createdAt: String(r.createdAt),
    updatedAt: String(r.updatedAt),
    trialEndsAt: r.trialEndsAt ? String(r.trialEndsAt) : null,
    stripeCustomerId: r.stripeCustomerId ? String(r.stripeCustomerId) : null,
    stripeSubscriptionId: r.stripeSubscriptionId ? String(r.stripeSubscriptionId) : null,
    stripeStatus: r.stripeStatus ? String(r.stripeStatus) : null,
    referralCode: r.referralCode ? String(r.referralCode) : null,
    referredBy: r.referredBy ? String(r.referredBy) : null,
    normsOptIn: Boolean(r.normsOptIn) || r.normsOptIn === 1,
    sessionVersion: Number(r.sessionVersion) || 0,
  };
}

export function effectivePlan(user: UserRecord | null): { plan: "free" | "pro"; trial: boolean } {
  if (!user || user.plan !== "pro") return { plan: "free", trial: false };
  if (user.trialEndsAt && new Date(user.trialEndsAt).getTime() <= Date.now()) {
    return { plan: "free", trial: false };
  }
  if (user.stripeSubscriptionId && !["active", "trialing", "past_due"].includes(user.stripeStatus || "")) {
    return { plan: "free", trial: false };
  }
  return { plan: "pro", trial: Boolean(user.trialEndsAt) };
}

function mapShare(r: Row | undefined): ShareRecord | null {
  if (!r) return null;
  return {
    id: String(r.id),
    userId: String(r.userId),
    token: String(r.token),
    createdAt: String(r.createdAt),
    expiresAt: r.expiresAt ? String(r.expiresAt) : null,
  };
}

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

function recordModerationEvent(storyId: string, action: "hide" | "restore" | "clear", actor: string): ModerationEventRecord {
  const id = generateId();
  const createdAt = new Date().toISOString();
  moderationEventInsert.run(id, storyId, action, actor, createdAt);
  return { id, storyId, action, actor, createdAt };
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

export const db = {
  users: {
    findById(id: string) {
      return mapUser(userById.get(id) as Row | undefined);
    },
    findByEmail(email: string) {
      return mapUser(userByEmail.get(email) as Row | undefined);
    },
    findByReferralCode(code: string) {
      return mapUser(userByReferralCode.get(code) as Row | undefined);
    },
    referralCount(userId: string) {
      return (userReferralCount.get(userId) as Row).c as number;
    },
    ensureReferralCode(userId: string): string {
      const user = mapUser(userById.get(userId) as Row | undefined);
      if (user?.referralCode) return user.referralCode;
      const code = generateId().slice(0, 8).toUpperCase();
      userSetReferralCode.run(code, new Date().toISOString(), userId);
      return code;
    },
    findByStripeCustomer(customerId: string) {
      return mapUser(userByStripeCustomer.get(customerId) as Row | undefined);
    },
    list() {
      return (userList.all() as Row[]).map((row) => mapUser(row)).filter((u): u is UserRecord => Boolean(u));
    },
    create(user: NewUser): UserRecord {
      const id = generateId();
      const now = new Date().toISOString();
      const referralCode = generateId().slice(0, 8).toUpperCase();
      userInsert.run(id, user.name, user.email, user.password, user.createdAt || now, now, referralCode, user.referredBy || null);
      return {
        ...user,
        id,
        plan: "free",
        createdAt: user.createdAt || now,
        updatedAt: now,
        trialEndsAt: null,
        stripeCustomerId: null,
        stripeSubscriptionId: null,
        stripeStatus: null,
        referralCode,
        referredBy: user.referredBy || null,
        normsOptIn: false,
        sessionVersion: 0,
      };
    },
    setNormsOptIn(userId: string, optIn: boolean) {
      userSetNormsOptIn.run(optIn ? 1 : 0, new Date().toISOString(), userId);
    },
    countNormsOptIn() {
      return (userNormsOptInCount.get() as Row).c as number;
    },
    updatePassword(userId: string, password: string) {
      userUpdatePassword.run(password, new Date().toISOString(), userId);
    },
    bumpSessionVersion(userId: string) {
      userBumpSessionVersion.run(new Date().toISOString(), userId);
    },
    updatePlan(userId: string, plan: "free" | "pro") {
      userUpdatePlan.run(plan, new Date().toISOString(), userId);
    },
    startTrial(userId: string, days = 7) {
      const endsAt = new Date(Date.now() + days * 24 * 60 * 60 * 1000).toISOString();
      userStartTrial.run(endsAt, new Date().toISOString(), userId);
      return endsAt;
    },
    setStripe(userId: string, customerId: string | null, subscriptionId: string | null, status: string | null) {
      userSetStripe.run(customerId, subscriptionId, status, new Date().toISOString(), userId);
    },
    setSubscription(userId: string, plan: "free" | "pro", subscriptionId: string | null, status: string | null) {
      userSetSubscription.run(plan, subscriptionId, status, new Date().toISOString(), userId);
    },
    remove(userId: string) {
      transaction(() => {
        const pairs = [
          ["BigFiveAnswer", "BigFiveAssessment"],
          ["MIAnswer", "MIAssessment"],
          ["CognitiveAnswer", "CognitiveAssessment"],
          ["ValuesAnswer", "ValuesAssessment"],
          ["EQAnswer", "EQAssessment"],
          ["CapabilityAnswer", "CapabilityAssessment"],
          ["MBTIAnswer", "MBTIAssessment"],
          ["ResilienceAnswer", "ResilienceAssessment"],
        ] as const;
        for (const [answerTable, assessmentTable] of pairs) {
          sqlite
            .prepare(`DELETE FROM "${answerTable}" WHERE assessmentId IN (SELECT id FROM "${assessmentTable}" WHERE userId = ?)`)
            .run(userId);
          sqlite.prepare(`DELETE FROM "${assessmentTable}" WHERE userId = ?`).run(userId);
        }
        sqlite.prepare(`DELETE FROM "CourseProgress" WHERE userId = ?`).run(userId);
        sqlite.prepare(`DELETE FROM "CourseLessonProgress" WHERE userId = ?`).run(userId);
        sqlite.prepare(`DELETE FROM "GrowthGoal" WHERE userId = ?`).run(userId);
        sqlite.prepare(`DELETE FROM "GrowthActivity" WHERE userId = ?`).run(userId);
        sqlite.prepare(`DELETE FROM "LifestyleAssessment" WHERE userId = ?`).run(userId);
        sqlite.prepare(`DELETE FROM "DecisionAssessment" WHERE userId = ?`).run(userId);
        sqlite.prepare(`DELETE FROM "CriticalThinkingAssessment" WHERE userId = ?`).run(userId);
        sqlite.prepare(`DELETE FROM "DiscAssessment" WHERE userId = ?`).run(userId);
        sqlite.prepare(`DELETE FROM "SjtAssessment" WHERE userId = ?`).run(userId);
        sqlite.prepare(`DELETE FROM "WellbeingAssessment" WHERE userId = ?`).run(userId);
        sqlite.prepare(`DELETE FROM "InterpersonalAssessment" WHERE userId = ?`).run(userId);
        sqlite.prepare(`DELETE FROM "RiskAssessment" WHERE userId = ?`).run(userId);
        sqlite.prepare(`DELETE FROM "CognitiveLabAssessment" WHERE userId = ?`).run(userId);
        sqlite.prepare(`DELETE FROM "ChronotypeAssessment" WHERE userId = ?`).run(userId);
        sqlite.prepare(`DELETE FROM "BrainDominanceAssessment" WHERE userId = ?`).run(userId);
        sqlite.prepare(`DELETE FROM "LearningStyleAssessment" WHERE userId = ?`).run(userId);
        sqlite.prepare(`DELETE FROM "FinancialAssessment" WHERE userId = ?`).run(userId);
        sqlite.prepare(`DELETE FROM "CoachMessage" WHERE userId = ?`).run(userId);
        sqlite.prepare(`DELETE FROM "GrowthStory" WHERE userId = ?`).run(userId);
        sqlite.prepare(`DELETE FROM "StoryReport" WHERE userId = ?`).run(userId);
        sqlite.prepare(`DELETE FROM "GrowthReview" WHERE userId = ?`).run(userId);
        sqlite.prepare(`DELETE FROM "ShareProfile" WHERE userId = ?`).run(userId);
        sqlite.prepare(`DELETE FROM "PasswordResetToken" WHERE userId = ?`).run(userId);
        sqlite.prepare(`DELETE FROM "PlanActionProgress" WHERE userId = ?`).run(userId);
        sqlite.prepare(`DELETE FROM "User" WHERE id = ?`).run(userId);
      });
    },
  },
  passwordReset: {
    create(userId: string) {
      const token = randomBytes(32).toString("hex");
      const tokenHash = createHash("sha256").update(token).digest("hex");
      const now = new Date().toISOString();
      const expiresAt = new Date(Date.now() + 30 * 60 * 1000).toISOString();
      resetTokenInsert.run(generateId(), userId, tokenHash, expiresAt, now);
      return { token, expiresAt };
    },
    findValid(token: string) {
      const tokenHash = createHash("sha256").update(token).digest("hex");
      const row = resetTokenByHash.get(tokenHash) as Row | undefined;
      if (!row) return null;
      if (new Date(String(row.expiresAt)).getTime() <= Date.now()) return null;
      return { id: String(row.id), userId: String(row.userId) };
    },
    markUsed(id: string) {
      resetTokenMarkUsed.run(id);
    },
  },
  shareProfiles: {
    findByToken(token: string) {
      return mapShare(shareByToken.get(token) as Row | undefined);
    },
    findByUser(userId: string) {
      return mapShare(shareByUser.get(userId) as Row | undefined);
    },
    upsert(userId: string, token: string, expiresAt: string) {
      const id = generateId();
      const now = new Date().toISOString();
      transaction(() => {
        shareDeleteByUser.run(userId);
        shareInsert.run(id, userId, token, now, expiresAt);
      });
      return { id, userId, token, createdAt: now, expiresAt };
    },
    deleteByUser(userId: string) {
      shareDeleteByUser.run(userId);
    },
  },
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
        return { ...existing, status, updatedAt: now, completedAt };
      }
      const id = generateId();
      courseProgressInsert.run(id, userId, courseId, status, now, now, completedAt);
      touchGrowthActivity(userId, new Date(now));
      return { id, userId, courseId, status, createdAt: now, updatedAt: now, completedAt };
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
        return { ...existing, completed, completedAt, updatedAt: now, xp: completed ? xp : 0 };
      }
      const id = generateId();
      courseLessonInsert.run(id, userId, courseId, lessonId, completed ? 1 : 0, completedAt, now, completed ? xp : 0);
      return { id, userId, courseId, lessonId, completed, completedAt, updatedAt: now, notes: null, xp: completed ? xp : 0 };
    },
    setNotes(userId: string, courseId: string, lessonId: string, notes: string) {
      const existing = mapCourseLessonProgress(courseLessonByTriple.get(userId, courseId, lessonId) as Row | undefined);
      const now = new Date().toISOString();
      if (existing) {
        courseLessonNotesUpdate.run(notes, now, existing.id);
        return { ...existing, notes, updatedAt: now };
      }
      const id = generateId();
      courseLessonInsert.run(id, userId, courseId, lessonId, 0, null, now);
      courseLessonNotesUpdate.run(notes, now, id);
      return { id, userId, courseId, lessonId, completed: false, completedAt: null, updatedAt: now, notes, xp: 0 };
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
  bigFive: createRepo<BigFiveRecord>("BigFiveAssessment", "BigFiveAnswer", [
    "openness", "conscientiousness", "extraversion", "agreeableness", "neuroticism",
  ]),
  mi: createRepo<MIRecord>("MIAssessment", "MIAnswer", [
    "linguistic", "logicalMathematical", "spatial", "musical",
    "bodilyKinesthetic", "interpersonal", "intrapersonal", "naturalistic",
  ]),
  cognitive: createRepo<CognitiveRecord>("CognitiveAssessment", "CognitiveAnswer", [
    "logicScore", "logicTime", "logicCorrect", "logicTotal",
    "memorySpan", "memoryBackwardSpan", "memoryCorrect", "memoryTotal",
    "speedScore", "speedCorrect", "speedTotal",
    "overallScore", "iqEstimate",
    "verbalScore", "verbalCorrect", "verbalTotal",
    "numericalScore", "numericalCorrect", "numericalTotal",
  ], ["time"]),
  values: createRepo<ValuesRecord>("ValuesAssessment", "ValuesAnswer", [
    "selfDirection", "stimulation", "hedonism", "achievement", "power",
    "security", "conformity", "tradition", "benevolence", "universalism",
  ]),
  eq: createRepo<EQRecord>("EQAssessment", "EQAnswer", [
    "selfAwareness", "emotionRegulation", "empathy", "communication",
    "conflictResolution", "collaboration",
  ]),
  capability: createRepo<CapabilityRecord>("CapabilityAssessment", "CapabilityAnswer", [
    "heightCm", "weightKg", "age", "sleepHours", "exercisePerWeek", "stepsPerDay",
    "strength", "endurance", "flexibility", "coordination",
    "vocabulary", "expression", "comprehension",
    "planning", "focus", "collaboration", "adaptability",
  ]),
  mbti: createRepo<MBTIRecord>("MBTIAssessment", "MBTIAnswer", [
    "type", "eScore", "iScore", "sScore", "nScore", "tScore", "fScore", "jScore", "pScore",
  ]),
  resilience: createRepo<ResilienceRecord>("ResilienceAssessment", "ResilienceAnswer", [
    "growthMindset", "learningAgility", "resilience", "perseverance",
  ]),
  lifestyle: {
    findLatest(userId: string) {
      return mapAssessment<LifestyleRecord>(lifestyleLatest.get(userId) as Row | undefined);
    },
    findAll(userId: string) {
      return (lifestyleAll.all(userId) as Row[]).map((r) => mapAssessment<LifestyleRecord>(r) as LifestyleRecord);
    },
    save(input: LifestyleInputs & { userId: string; createdAt?: string }) {
      const id = generateId();
      const createdAt = input.createdAt || new Date().toISOString();
      const scores = computeLifestyleScores(input);
      lifestyleInsert.run(
        id, input.userId, createdAt,
        input.sleepHours, input.sleepQuality, input.sleepRegular,
        input.exerciseDays, input.moderateMinutes, input.vigorousMinutes,
        input.stepsPerDay, input.sedentaryHours, input.stressDays,
        input.recoveryQuality, input.restBreaks, input.energyAfterWork,
        input.workHours, input.screenHours, input.pressureLevel,
        scores.sleepScore, scores.activityScore, scores.recoveryScore,
        scores.loadScore, scores.energyIndex, scores.metMinutes
      );
      touchGrowthActivity(input.userId, new Date(createdAt));
      return { ...input, ...scores, id, createdAt };
    },
  },
  financial: {
    findLatest(userId: string) {
      return mapAssessment<FinancialRecord>(financialLatest.get(userId) as Row | undefined);
    },
    findAll(userId: string) {
      return (financialAll.all(userId) as Row[]).map((r) => mapAssessment<FinancialRecord>(r) as FinancialRecord);
    },
    save(input: FinancialInputs & { userId: string; createdAt?: string; quality?: string | null }) {
      const id = generateId();
      const createdAt = input.createdAt || new Date().toISOString();
      const scores = computeFinancialScores(input);
      financialInsert.run(
        id, input.userId, createdAt, input.quality ?? null,
        input.emergencyFundMonths, input.savingsRatePercent, input.debtToIncomePercent,
        input.monthlySurplusPercent, input.incomeStability, input.budgetTracking,
        input.insuranceCoverage, input.contingencyPlan, input.financialStress,
        input.investmentDiversification, input.longTermPlan, input.retirementPlanning,
        scores.bufferScore, scores.cashflowScore, scores.protectionScore,
        scores.progressScore, scores.financialHealthIndex
      );
      touchGrowthActivity(input.userId, new Date(createdAt));
      return { ...input, ...scores, id, createdAt };
    },
  },
  decision: {
    findLatest(userId: string) {
      return mapAssessment<DecisionRecord>(decisionLatest.get(userId) as Row | undefined);
    },
    findAll(userId: string) {
      return (decisionAll.all(userId) as Row[]).map((r) => mapAssessment<DecisionRecord>(r) as DecisionRecord);
    },
    save(input: DecisionScores & { userId: string; createdAt?: string; quality?: string | null }) {
      const id = generateId();
      const createdAt = input.createdAt || new Date().toISOString();
      decisionInsert.run(
        id, input.userId, createdAt, input.quality ?? null,
        input.correct, input.total, input.accuracy, input.avgConfidence,
        input.calibrationScore, input.overconfidence, input.patientChoices,
        input.totalChoices, input.timePreferenceScore, input.decisionIndex
      );
      touchGrowthActivity(input.userId, new Date(createdAt));
      return { ...input, id, createdAt };
    },
  },
  criticalThinking: {
    findLatest(userId: string) {
      return mapAssessment<CriticalThinkingRecord>(criticalThinkingLatest.get(userId) as Row | undefined);
    },
    findAll(userId: string) {
      return (criticalThinkingAll.all(userId) as Row[]).map((r) => mapAssessment<CriticalThinkingRecord>(r) as CriticalThinkingRecord);
    },
    save(input: CriticalThinkingScores & { userId: string; createdAt?: string; quality?: string | null }) {
      const id = generateId();
      const createdAt = input.createdAt || new Date().toISOString();
      criticalThinkingInsert.run(
        id, input.userId, createdAt,
        input.quality ?? null,
        input.correct, input.total, input.overallScore,
        input.assumptions, input.deductions, input.inferences, input.arguments
      );
      touchGrowthActivity(input.userId, new Date(createdAt));
      return { ...input, id, createdAt };
    },
  },
  disc: {
    findLatest(userId: string) {
      return mapAssessment<DiscRecord>(discLatest.get(userId) as Row | undefined);
    },
    findAll(userId: string) {
      return (discAll.all(userId) as Row[]).map((r) => mapAssessment<DiscRecord>(r) as DiscRecord);
    },
    save(input: DiscScores & { userId: string; createdAt?: string; quality?: string | null }) {
      const id = generateId();
      const createdAt = input.createdAt || new Date().toISOString();
      discInsert.run(
        id, input.userId, createdAt,
        input.quality ?? null,
        input.d, input.i, input.s, input.c,
        input.dominant, input.secondary, input.balance
      );
      touchGrowthActivity(input.userId, new Date(createdAt));
      return { ...input, id, createdAt };
    },
  },
  sjt: {
    findLatest(userId: string) {
      return mapAssessment<SjtRecord>(sjtLatest.get(userId) as Row | undefined);
    },
    findAll(userId: string) {
      return (sjtAll.all(userId) as Row[]).map((r) => mapAssessment<SjtRecord>(r) as SjtRecord);
    },
    save(input: SjtScores & { userId: string; createdAt?: string; quality?: string | null }) {
      const id = generateId();
      const createdAt = input.createdAt || new Date().toISOString();
      sjtInsert.run(
        id, input.userId, createdAt, input.quality ?? null,
        input.overallScore,
        input.domainScores.communication || 0,
        input.domainScores.conflict || 0,
        input.domainScores.execution || 0,
        input.domainScores.collaboration || 0,
        input.domainScores.customer || 0,
        input.domainScores.delegation || 0
      );
      touchGrowthActivity(input.userId, new Date(createdAt));
      return { ...input, id, createdAt };
    },
  },
  wellbeing: {
    findLatest(userId: string) {
      return mapAssessment<WellbeingRecord>(wellbeingLatest.get(userId) as Row | undefined);
    },
    findAll(userId: string) {
      return (wellbeingAll.all(userId) as Row[]).map((r) => mapAssessment<WellbeingRecord>(r) as WellbeingRecord);
    },
    save(input: WellbeingScores & { userId: string; createdAt?: string; quality?: string | null }) {
      const id = generateId();
      const createdAt = input.createdAt || new Date().toISOString();
      wellbeingInsert.run(
        id, input.userId, createdAt, input.quality || null,
        input.stressRaw, input.stressScore,
        input.satisfactionRaw, input.satisfactionScore,
        input.meaningRaw, input.meaningScore,
        input.positiveAffect, input.negativeAffect,
        input.emotionalBalance, input.wellbeingIndex
      );
      touchGrowthActivity(input.userId, new Date(createdAt));
      return { ...input, id, createdAt };
    },
  },
  interpersonal: {
    findLatest(userId: string) {
      return mapAssessment<InterpersonalRecord>(interpersonalLatest.get(userId) as Row | undefined);
    },
    findAll(userId: string) {
      return (interpersonalAll.all(userId) as Row[]).map((r) => mapAssessment<InterpersonalRecord>(r) as InterpersonalRecord);
    },
    save(input: InterpersonalScores & { userId: string; createdAt?: string; quality?: string | null }) {
      const id = generateId();
      const createdAt = input.createdAt || new Date().toISOString();
      interpersonalInsert.run(
        id, input.userId, createdAt, input.quality || null,
        input.empathyPerspectiveTaking, input.empathyEmpathicConcern,
        input.empathyPersonalDistress, input.empathyFantasy, input.empathyBalance,
        input.conflictCompeting, input.conflictCollaborating, input.conflictCompromising,
        input.conflictAvoiding, input.conflictAccommodating,
        input.dominantStyle, input.secondaryStyle, input.styleBalance
      );
      touchGrowthActivity(input.userId, new Date(createdAt));
      return { ...input, id, createdAt };
    },
  },
  risk: {
    findLatest(userId: string) {
      return mapAssessment<RiskRecord>(riskLatest.get(userId) as Row | undefined);
    },
    findAll(userId: string) {
      return (riskAll.all(userId) as Row[]).map((r) => mapAssessment<RiskRecord>(r) as RiskRecord);
    },
    save(input: RiskScores & { userId: string; createdAt?: string; quality?: string | null }) {
      const id = generateId();
      const createdAt = input.createdAt || new Date().toISOString();
      riskInsert.run(
        id, input.userId, createdAt, input.quality ?? null,
        input.financialScore, input.healthScore, input.recreationalScore,
        input.socialScore, input.ethicalScore, input.overallScore
      );
      touchGrowthActivity(input.userId, new Date(createdAt));
      return { ...input, id, createdAt };
    },
  },
  cognitiveLab: {
    findLatest(userId: string) {
      return mapAssessment<CognitiveLabRecord>(cognitiveLabLatest.get(userId) as Row | undefined);
    },
    findAll(userId: string) {
      return (cognitiveLabAll.all(userId) as Row[]).map((r) => mapAssessment<CognitiveLabRecord>(r) as CognitiveLabRecord);
    },
    save(input: CognitiveLabScores & { userId: string; createdAt?: string }) {
      const id = generateId();
      const createdAt = input.createdAt || new Date().toISOString();
      cognitiveLabInsert.run(
        id, input.userId, createdAt,
        input.stroopAccuracy, input.stroopScore,
        input.sartCommission, input.sartOmission, input.sartScore,
        input.reasoningAccuracy, input.reasoningScore, input.overallScore
      );
      touchGrowthActivity(input.userId, new Date(createdAt));
      return { ...input, id, createdAt };
    },
  },
  chronotype: {
    findLatest(userId: string) {
      return mapAssessment<ChronotypeRecord>(chronotypeLatest.get(userId) as Row | undefined);
    },
    findAll(userId: string) {
      return (chronotypeAll.all(userId) as Row[]).map((r) => mapAssessment<ChronotypeRecord>(r) as ChronotypeRecord);
    },
    save(input: ChronotypeScores & { userId: string; createdAt?: string; quality?: string | null }) {
      const id = generateId();
      const createdAt = input.createdAt || new Date().toISOString();
      chronotypeInsert.run(id, input.userId, createdAt, input.quality ?? null, input.score, input.type);
      touchGrowthActivity(input.userId, new Date(createdAt));
      return { ...input, id, createdAt };
    },
  },
  brainDominance: {
    findLatest(userId: string) {
      return mapAssessment<BrainDominanceRecord>(brainDominanceLatest.get(userId) as Row | undefined);
    },
    findAll(userId: string) {
      return (brainDominanceAll.all(userId) as Row[]).map((r) => mapAssessment<BrainDominanceRecord>(r) as BrainDominanceRecord);
    },
    save(input: BrainDominanceScores & { userId: string; createdAt?: string; quality?: string | null }) {
      const id = generateId();
      const createdAt = input.createdAt || new Date().toISOString();
      brainDominanceInsert.run(id, input.userId, createdAt, input.quality ?? null, input.leftScore, input.rightScore, input.type);
      touchGrowthActivity(input.userId, new Date(createdAt));
      return { ...input, id, createdAt };
    },
  },
  learningStyle: {
    findLatest(userId: string) {
      return mapAssessment<LearningStyleRecord>(learningStyleLatest.get(userId) as Row | undefined);
    },
    findAll(userId: string) {
      return (learningStyleAll.all(userId) as Row[]).map((r) => mapAssessment<LearningStyleRecord>(r) as LearningStyleRecord);
    },
    save(input: LearningStyleScores & { userId: string; createdAt?: string; quality?: string | null }) {
      const id = generateId();
      const createdAt = input.createdAt || new Date().toISOString();
      learningStyleInsert.run(id, input.userId, createdAt, input.quality ?? null, input.visualScore, input.auditoryScore, input.kinestheticScore, input.type);
      touchGrowthActivity(input.userId, new Date(createdAt));
      return { ...input, id, createdAt };
    },
  },
  migrations: {
    applied() {
      return [...appliedMigrations];
    },
  },
};
