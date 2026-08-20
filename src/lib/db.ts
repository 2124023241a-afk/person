import { SCHEMA_SQL } from "./schema.ts";
import { sqlite } from "./sqlite.ts";
import { runMigrations, type Migration } from "./migrations.ts";
import { createRepo, createSimpleRepo, type AssessmentRecordBase } from "./assessment-repo.ts";
import { validationRepo } from "./db/validation.ts";
import { createPasswordResetRepo, createUserRepo } from "./db/users.ts";
import { createShareRepo } from "./db/share.ts";
import { createReportUnlockRepo } from "./db/report-unlock.ts";
import { createGrowthRepo } from "./db/growth.ts";
import type { BigFiveAssessment, BrainDominanceAssessment, CapabilityAssessment, CharacterStrengthsAssessment, ChronotypeAssessment, CognitiveAssessment, CognitiveLabAssessment, CriticalThinkingAssessment, DecisionAssessment, DiscAssessment, EQAssessment, FinancialAssessment, InterpersonalAssessment, JungianCognitiveAssessment, LearningStyleAssessment, LifestyleAssessment, MIAssessment, MBTIAssessment, NBackAssessment, ProcessingSpeedAssessment, QualityReport, ResilienceAssessment, RiskAssessment, SjtAssessment, TaskSwitchingAssessment, ValuesAssessment, WellbeingAssessment } from "./api-types.ts";

import { generateId } from "./id.ts";
export { generateId };
export type { AnswerRow, SavedAssessment, AssessmentRepo, AssessmentSimpleRepo } from "./assessment-repo.ts";
export type { PortfolioEvidenceRecord } from "./db/portfolio.ts";
import { createPortfolioRepo } from "./db/portfolio.ts";

// SQLite storage uses the shared node:sqlite connection in src/lib/sqlite.ts.
function applyValidationAndAnalytics() {
  sqlite.exec(`
    CREATE TABLE IF NOT EXISTS "ValidationReview" (
      id TEXT PRIMARY KEY,
      assessmentKey TEXT NOT NULL UNIQUE,
      status TEXT NOT NULL DEFAULT 'draft',
      reliability REAL,
      sampleSize INTEGER,
      reviewer TEXT NOT NULL DEFAULT '',
      notes TEXT NOT NULL DEFAULT '',
      updatedAt TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS "AnalyticsEvent" (
      id TEXT PRIMARY KEY,
      userId TEXT,
      event TEXT NOT NULL,
      path TEXT,
      meta TEXT,
      createdAt TEXT NOT NULL
    );
    CREATE INDEX IF NOT EXISTS "idx_analytics_event_created" ON "AnalyticsEvent"("event", "createdAt");
    CREATE INDEX IF NOT EXISTS "idx_analytics_event_user" ON "AnalyticsEvent"("userId", "createdAt");
  `);
}

function applyRetestColumns() {
  ensureColumn("ValidationReview", "retestReliability", "retestReliability REAL");
  ensureColumn("ValidationReview", "retestPairs", "retestPairs INTEGER");
  ensureColumn("ValidationReview", "sampleComposition", "sampleComposition TEXT NOT NULL DEFAULT ''");
}

function applyFeaturedStories() {
  ensureColumn("GrowthStory", "featured", "featured INTEGER NOT NULL DEFAULT 0");
}

function applyCharacterStrengths() {
  sqlite.exec(`
    CREATE TABLE IF NOT EXISTS "CharacterStrengthsAssessment" (
      id TEXT PRIMARY KEY,
      userId TEXT NOT NULL,
      createdAt TEXT NOT NULL,
      completed INTEGER NOT NULL DEFAULT 0,
      quality TEXT,
      creativity REAL,
      curiosity REAL,
      judgment REAL,
      loveOfLearning REAL,
      perspective REAL,
      bravery REAL,
      perseverance REAL,
      honesty REAL,
      zest REAL,
      love REAL,
      kindness REAL,
      socialIntelligence REAL,
      teamwork REAL,
      fairness REAL,
      leadership REAL,
      forgiveness REAL,
      humility REAL,
      prudence REAL,
      selfRegulation REAL,
      appreciationOfBeauty REAL,
      gratitude REAL,
      hope REAL,
      humor REAL,
      spirituality REAL,
      FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE
    );
    CREATE INDEX IF NOT EXISTS "idx_character_strengths_user" ON "CharacterStrengthsAssessment"("userId");
    CREATE TABLE IF NOT EXISTS "CharacterStrengthsAnswer" (
      id TEXT PRIMARY KEY,
      assessmentId TEXT NOT NULL,
      questionId INTEGER NOT NULL,
      dimension TEXT NOT NULL,
      score INTEGER NOT NULL,
      FOREIGN KEY ("assessmentId") REFERENCES "CharacterStrengthsAssessment"("id") ON DELETE CASCADE
    );
    CREATE INDEX IF NOT EXISTS "idx_character_strengths_answer" ON "CharacterStrengthsAnswer"("assessmentId");
  `);
}

function applyEnterpriseReady() {
  ensureColumn("ValidationReview", "enterpriseReady", "enterpriseReady INTEGER NOT NULL DEFAULT 0");
}

function applyNBack() {
  sqlite.exec(`
    CREATE TABLE IF NOT EXISTS "NBackAssessment" (
      id TEXT PRIMARY KEY,
      userId TEXT NOT NULL,
      createdAt TEXT NOT NULL,
      completed INTEGER NOT NULL DEFAULT 0,
      quality TEXT,
      correct INTEGER,
      total INTEGER,
      accuracy REAL,
      hitRate REAL,
      falseAlarmRate REAL,
      dPrime REAL,
      avgResponseTime REAL,
      score REAL,
      FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE
    );
    CREATE INDEX IF NOT EXISTS "idx_nback_user" ON "NBackAssessment"("userId");
  `);
}

function applyProcessingSpeed() {
  sqlite.exec(`
    CREATE TABLE IF NOT EXISTS "ProcessingSpeedAssessment" (
      id TEXT PRIMARY KEY,
      userId TEXT NOT NULL,
      createdAt TEXT NOT NULL,
      completed INTEGER NOT NULL DEFAULT 0,
      quality TEXT,
      correct INTEGER,
      total INTEGER,
      accuracy REAL,
      avgResponseTime REAL,
      rtSd REAL,
      speedScore REAL,
      consistencyScore REAL,
      score REAL,
      FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE
    );
    CREATE INDEX IF NOT EXISTS "idx_processing_speed_user" ON "ProcessingSpeedAssessment"("userId");
  `);
}

function applyTaskSwitching() {
  sqlite.exec(`
    CREATE TABLE IF NOT EXISTS "TaskSwitchingAssessment" (
      id TEXT PRIMARY KEY,
      userId TEXT NOT NULL,
      createdAt TEXT NOT NULL,
      completed INTEGER NOT NULL DEFAULT 0,
      quality TEXT,
      correct INTEGER,
      total INTEGER,
      accuracy REAL,
      avgResponseTime REAL,
      switchTrials INTEGER,
      repeatTrials INTEGER,
      switchAccuracy REAL,
      repeatAccuracy REAL,
      switchCost REAL,
      speedScore REAL,
      efficiencyScore REAL,
      score REAL,
      FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE
    );
    CREATE INDEX IF NOT EXISTS "idx_task_switching_user" ON "TaskSwitchingAssessment"("userId");
  `);
}

function applyPortfolio() {
  sqlite.exec(`
    CREATE TABLE IF NOT EXISTS "PortfolioEvidence" (
      id TEXT PRIMARY KEY,
      userId TEXT NOT NULL,
      title TEXT NOT NULL,
      description TEXT NOT NULL DEFAULT '',
      evidenceType TEXT NOT NULL DEFAULT 'project',
      evidenceUrl TEXT NOT NULL DEFAULT '',
      roleKey TEXT NOT NULL DEFAULT '',
      abilityTags TEXT NOT NULL DEFAULT '',
      monthsActive REAL NOT NULL DEFAULT 0,
      outcome TEXT NOT NULL DEFAULT '',
      sourceNote TEXT NOT NULL DEFAULT '',
      createdAt TEXT NOT NULL,
      updatedAt TEXT NOT NULL,
      FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE
    );
    CREATE INDEX IF NOT EXISTS "idx_portfolio_evidence_user" ON "PortfolioEvidence"("userId");
  `);
}

function applyJungian() {
  sqlite.exec(`
    CREATE TABLE IF NOT EXISTS "JungianCognitiveAssessment" (
      id TEXT PRIMARY KEY,
      userId TEXT NOT NULL,
      createdAt TEXT NOT NULL,
      completed INTEGER NOT NULL DEFAULT 0,
      quality TEXT,
      ni REAL,
      ne REAL,
      si REAL,
      se REAL,
      ti REAL,
      te REAL,
      fi REAL,
      fe REAL,
      dominant TEXT,
      secondary TEXT,
      blindSpot TEXT,
      functionOrder TEXT,
      introvertedScore REAL,
      extravertedScore REAL,
      perceivingScore REAL,
      judgingScore REAL,
      FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE
    );
    CREATE INDEX IF NOT EXISTS "idx_jungian_user" ON "JungianCognitiveAssessment"("userId");
    CREATE TABLE IF NOT EXISTS "JungianCognitiveAnswer" (
      id TEXT PRIMARY KEY,
      assessmentId TEXT NOT NULL,
      questionId INTEGER NOT NULL,
      dimension TEXT NOT NULL,
      score INTEGER NOT NULL,
      FOREIGN KEY ("assessmentId") REFERENCES "JungianCognitiveAssessment"("id") ON DELETE CASCADE
    );
    CREATE INDEX IF NOT EXISTS "idx_jungian_answer" ON "JungianCognitiveAnswer"("assessmentId");
  `);
}

function applyCourseRatings() {
  ensureColumn("CourseProgress", "baselineRating", "baselineRating INTEGER");
  ensureColumn("CourseProgress", "outcomeRating", "outcomeRating INTEGER");
  ensureColumn("CourseProgress", "ratingUpdatedAt", "ratingUpdatedAt TEXT");
}

function applyQuizResults() {
  ensureColumn("CourseLessonProgress", "quizCorrect", "quizCorrect INTEGER");
  ensureColumn("CourseLessonProgress", "quizTotal", "quizTotal INTEGER");
  ensureColumn("CourseLessonProgress", "quizAttempts", "quizAttempts INTEGER");
  ensureColumn("CourseLessonProgress", "quizUpdatedAt", "quizUpdatedAt TEXT");
}

function applyCourseReviews() {
  ensureColumn("CourseProgress", "reviewCount", "reviewCount INTEGER NOT NULL DEFAULT 0");
  ensureColumn("CourseProgress", "lastReviewedAt", "lastReviewedAt TEXT");
}

function applyCoachWeeklyReports() {
  sqlite.exec(`
    CREATE TABLE IF NOT EXISTS "CoachWeeklyReport" (
      id TEXT PRIMARY KEY,
      userId TEXT NOT NULL,
      weekStart TEXT NOT NULL,
      contentJson TEXT NOT NULL,
      statsJson TEXT NOT NULL,
      createdAt TEXT NOT NULL,
      updatedAt TEXT NOT NULL,
      UNIQUE ("userId", "weekStart"),
      FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE
    );
    CREATE INDEX IF NOT EXISTS "idx_coach_weekly_user" ON "CoachWeeklyReport"("userId", "weekStart");
  `);
}

function applyReportUnlocks() {
  sqlite.exec(`
    CREATE TABLE IF NOT EXISTS "ReportUnlock" (
      id TEXT PRIMARY KEY,
      userId TEXT NOT NULL,
      reportKey TEXT NOT NULL,
      token TEXT NOT NULL,
      source TEXT NOT NULL DEFAULT 'checkout',
      createdAt TEXT NOT NULL,
      UNIQUE ("userId", "reportKey"),
      FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE
    );
    CREATE INDEX IF NOT EXISTS "idx_report_unlock_user" ON "ReportUnlock"("userId", "reportKey");
  `);
}

function applyCreemColumns() {
  ensureColumn("User", "creemCustomerId", "creemCustomerId TEXT");
  ensureColumn("User", "creemSubscriptionId", "creemSubscriptionId TEXT");
  ensureColumn("User", "creemStatus", "creemStatus TEXT");
}

function applyPrivacyRequests() {
  sqlite.exec(`
    CREATE TABLE IF NOT EXISTS "PrivacyRequest" (
      id TEXT PRIMARY KEY,
      email TEXT NOT NULL,
      requestType TEXT NOT NULL,
      details TEXT,
      status TEXT NOT NULL DEFAULT 'new',
      createdAt TEXT NOT NULL,
      resolvedAt TEXT
    )
  `);
}

const MIGRATIONS: Migration[] = [
  { id: "001-baseline", up: applyBaseline },
  { id: "002-validation-and-analytics", up: applyValidationAndAnalytics },
  { id: "003-validation-retest", up: applyRetestColumns },
  { id: "004-featured-stories", up: applyFeaturedStories },
  { id: "005-character-strengths", up: applyCharacterStrengths },
  { id: "006-validation-enterprise", up: applyEnterpriseReady },
  { id: "007-n-back", up: applyNBack },
  { id: "008-processing-speed", up: applyProcessingSpeed },
  { id: "009-task-switching", up: applyTaskSwitching },
  { id: "010-portfolio-evidence", up: applyPortfolio },
  { id: "011-user-goal", up: (sqlite) => {
    const cols = sqlite.prepare(`PRAGMA table_info("User")`).all() as { name: string }[];
    if (!cols.some((c) => c.name === "goalRoleKey")) sqlite.exec(`ALTER TABLE "User" ADD COLUMN goalRoleKey TEXT`);
  } },
  { id: "012-jungian-cognitive", up: applyJungian },
  { id: "013-course-ratings", up: applyCourseRatings },
  { id: "014-course-quiz-results", up: applyQuizResults },
  { id: "015-course-reviews", up: applyCourseReviews },
  { id: "016-coach-weekly-reports", up: applyCoachWeeklyReports },
  { id: "017-report-unlocks", up: applyReportUnlocks },
  { id: "018-creem-columns", up: applyCreemColumns },
  { id: "019-privacy-requests", up: applyPrivacyRequests },
];
const appliedMigrations = runMigrations(sqlite, MIGRATIONS);

const userRepo = createUserRepo();
const passwordResetRepo = createPasswordResetRepo();
const shareRepo = createShareRepo();
const reportUnlockRepo = createReportUnlockRepo();
const growthRepo = createGrowthRepo();
const portfolioRepo = createPortfolioRepo();

function createPrivacyRequestRepo() {
  const insert = sqlite.prepare(
    `INSERT INTO "PrivacyRequest" (id, email, requestType, details, status, createdAt)
     VALUES (?, ?, ?, ?, 'new', ?)`
  );
  return {
    create(input: { email: string; requestType: string; details?: string }) {
      const id = generateId();
      const now = new Date().toISOString();
      insert.run(id, input.email.toLowerCase(), input.requestType, input.details?.trim() || null, now);
      return { id, createdAt: now };
    },
  };
}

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
  ensureColumn("User", "creemCustomerId", "creemCustomerId TEXT");
  ensureColumn("User", "creemSubscriptionId", "creemSubscriptionId TEXT");
  ensureColumn("User", "creemStatus", "creemStatus TEXT");
  ensureColumn("User", "referralCode", "referralCode TEXT");
  ensureColumn("User", "referredBy", "referredBy TEXT");
  ensureColumn("User", "normsOptIn", "normsOptIn INTEGER NOT NULL DEFAULT 0");
  ensureColumn("User", "goalRoleKey", "goalRoleKey TEXT");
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
  creemCustomerId: string | null;
  creemSubscriptionId: string | null;
  creemStatus: string | null;
  referralCode: string | null;
  referredBy: string | null;
  normsOptIn: boolean;
  sessionVersion: number;
  goalRoleKey: string | null;
}

export interface NewUser {
  name: string;
  email: string;
  password: string;
  createdAt?: string;
  referredBy?: string;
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

export interface CharacterStrengthsRecord extends AssessmentRecordBase, CharacterStrengthsAssessment {
  quality: QualityReport | null;
}

export interface NBackRecord extends AssessmentRecordBase, NBackAssessment {
  quality: QualityReport | null;
}

export interface ProcessingSpeedRecord extends AssessmentRecordBase, ProcessingSpeedAssessment {
  quality: QualityReport | null;
}

export interface TaskSwitchingRecord extends AssessmentRecordBase, TaskSwitchingAssessment {
  quality: QualityReport | null;
}

export interface JungianRecord extends AssessmentRecordBase, JungianCognitiveAssessment {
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
  baselineRating: number | null;
  outcomeRating: number | null;
  ratingUpdatedAt: string | null;
  reviewCount: number;
  lastReviewedAt: string | null;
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
  quizCorrect: number | null;
  quizTotal: number | null;
  quizAttempts: number | null;
  quizUpdatedAt: string | null;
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
  featured: boolean;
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

export interface LocalizedText {
  en: string;
  zh: string;
  ja: string;
}

export interface CoachWeeklyReportContent {
  summary: LocalizedText;
  momentum: LocalizedText;
  focus: LocalizedText;
  blockers: LocalizedText;
  nextFocus: LocalizedText;
}

export interface CoachWeeklyReportStats {
  activeDays: number;
  goalsDone: number;
  coursesDone: number;
  lessonsDone: number;
  planDone: number;
  planTotal: number;
  completion: number;
  streak: number;
}

export interface CoachWeeklyReportRecord {
  id: string;
  userId: string;
  weekStart: string;
  content: CoachWeeklyReportContent;
  stats: CoachWeeklyReportStats;
  createdAt: string;
  updatedAt: string;
}

export interface ReportUnlockRecord {
  id: string;
  userId: string;
  reportKey: string;
  token: string;
  source: string;
  createdAt: string;
}

export function effectivePlan(user: UserRecord | null): { plan: "free" | "pro"; trial: boolean } {
  if (!user || user.plan !== "pro") return { plan: "free", trial: false };
  if (user.trialEndsAt && new Date(user.trialEndsAt).getTime() <= Date.now()) {
    return { plan: "free", trial: false };
  }
  const activeStatuses = ["active", "trialing", "past_due"];
  const stripeMismatch =
    user.stripeSubscriptionId && !activeStatuses.includes(user.stripeStatus || "");
  const creemMismatch =
    user.creemSubscriptionId && !activeStatuses.includes(user.creemStatus || "");
  if (stripeMismatch && creemMismatch) return { plan: "free", trial: false };
  return { plan: "pro", trial: Boolean(user.trialEndsAt) };
}

export const db = {
  validation: validationRepo,
  users: userRepo,
  passwordReset: passwordResetRepo,
  shareProfiles: shareRepo,
  reportUnlocks: reportUnlockRepo,
  privacyRequests: createPrivacyRequestRepo(),
  ...growthRepo,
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
  lifestyle: createSimpleRepo<LifestyleRecord>("LifestyleAssessment", [
    "sleepHours", "sleepQuality", "sleepRegular", "exerciseDays", "moderateMinutes", "vigorousMinutes", "stepsPerDay", "sedentaryHours", "stressDays", "recoveryQuality", "restBreaks", "energyAfterWork", "workHours", "screenHours", "pressureLevel", "sleepScore", "activityScore", "recoveryScore", "loadScore", "energyIndex", "metMinutes",
  ]),
  financial: createSimpleRepo<FinancialRecord>("FinancialAssessment", [
    "emergencyFundMonths", "savingsRatePercent", "debtToIncomePercent", "monthlySurplusPercent", "incomeStability", "budgetTracking", "insuranceCoverage", "contingencyPlan", "financialStress", "investmentDiversification", "longTermPlan", "retirementPlanning", "bufferScore", "cashflowScore", "protectionScore", "progressScore", "financialHealthIndex",
  ]),
  decision: createSimpleRepo<DecisionRecord>("DecisionAssessment", [
    "correct", "total", "accuracy", "avgConfidence", "calibrationScore", "overconfidence", "patientChoices", "totalChoices", "timePreferenceScore", "decisionIndex",
  ]),
  criticalThinking: createSimpleRepo<CriticalThinkingRecord>("CriticalThinkingAssessment", [
    "correct", "total", "overallScore", "assumptions", "deductions", "inferences", "arguments",
  ]),
  disc: createSimpleRepo<DiscRecord>("DiscAssessment", [
    "d", "i", "s", "c", "dominant", "secondary", "balance",
  ]),
  sjt: createSimpleRepo<SjtRecord>("SjtAssessment", [
    "overallScore", "communicationScore", "conflictScore", "executionScore", "collaborationScore", "customerScore", "delegationScore",
  ]),
  wellbeing: createSimpleRepo<WellbeingRecord>("WellbeingAssessment", [
    "stressRaw", "stressScore", "satisfactionRaw", "satisfactionScore", "meaningRaw", "meaningScore", "positiveAffect", "negativeAffect", "emotionalBalance", "wellbeingIndex",
  ]),
  interpersonal: createSimpleRepo<InterpersonalRecord>("InterpersonalAssessment", [
    "empathyPerspectiveTaking", "empathyEmpathicConcern", "empathyPersonalDistress", "empathyFantasy", "empathyBalance", "conflictCompeting", "conflictCollaborating", "conflictCompromising", "conflictAvoiding", "conflictAccommodating", "dominantStyle", "secondaryStyle", "styleBalance",
  ]),
  risk: createSimpleRepo<RiskRecord>("RiskAssessment", [
    "financialScore", "healthScore", "recreationalScore", "socialScore", "ethicalScore", "overallScore",
  ]),
  cognitiveLab: createSimpleRepo<CognitiveLabRecord>("CognitiveLabAssessment", [
    "stroopAccuracy", "stroopScore", "sartCommission", "sartOmission", "sartScore", "reasoningAccuracy", "reasoningScore", "overallScore",
  ]),
  chronotype: createSimpleRepo<ChronotypeRecord>("ChronotypeAssessment", [
    "score", "type",
  ]),
  brainDominance: createSimpleRepo<BrainDominanceRecord>("BrainDominanceAssessment", [
    "leftScore", "rightScore", "type",
  ]),
  learningStyle: createSimpleRepo<LearningStyleRecord>("LearningStyleAssessment", [
    "visualScore", "auditoryScore", "kinestheticScore", "type",
  ]),
  characterStrengths: createRepo<CharacterStrengthsRecord>("CharacterStrengthsAssessment", "CharacterStrengthsAnswer", [
    "creativity", "curiosity", "judgment", "loveOfLearning", "perspective",
    "bravery", "perseverance", "honesty", "zest", "love",
    "kindness", "socialIntelligence", "teamwork", "fairness", "leadership",
    "forgiveness", "humility", "prudence", "selfRegulation", "appreciationOfBeauty",
    "gratitude", "hope", "humor", "spirituality",
  ]),
  nBack: createSimpleRepo<NBackRecord>("NBackAssessment", [
    "correct", "total", "accuracy", "hitRate", "falseAlarmRate", "dPrime", "avgResponseTime", "score",
  ]),
  processingSpeed: createSimpleRepo<ProcessingSpeedRecord>("ProcessingSpeedAssessment", [
    "correct", "total", "accuracy", "avgResponseTime", "rtSd", "speedScore", "consistencyScore", "score",
  ]),
  taskSwitching: createSimpleRepo<TaskSwitchingRecord>("TaskSwitchingAssessment", [
    "correct", "total", "accuracy", "avgResponseTime", "switchTrials", "repeatTrials", "switchAccuracy", "repeatAccuracy", "switchCost", "speedScore", "efficiencyScore", "score",
  ]),
  jungianCognitive: createRepo<JungianRecord>("JungianCognitiveAssessment", "JungianCognitiveAnswer", [
    "ni", "ne", "si", "se", "ti", "te", "fi", "fe",
    "dominant", "secondary", "blindSpot", "functionOrder", "introvertedScore", "extravertedScore", "perceivingScore", "judgingScore",
  ]),
  portfolio: portfolioRepo,
  migrations: {
    applied() {
      return [...appliedMigrations];
    },
  },
};
