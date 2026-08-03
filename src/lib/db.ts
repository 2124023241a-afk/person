import { DatabaseSync } from "node:sqlite";
import { join } from "path";
import { SCHEMA_SQL } from "./schema";
import { BigFiveAssessment, CapabilityAssessment, CognitiveAssessment, EQAssessment, MIAssessment, MBTIAssessment, QualityReport, ValuesAssessment } from "./api-types";

// SQLite storage using Node's built-in node:sqlite driver.
// Single source of truth: dev.db (WAL mode, foreign keys on).
const dbPath = join(process.cwd(), "dev.db");
const sqlite = new DatabaseSync(dbPath);
sqlite.exec("PRAGMA journal_mode = WAL");
sqlite.exec("PRAGMA foreign_keys = ON");
sqlite.exec(SCHEMA_SQL);

// Older databases may predate the quality column.
function ensureColumn(table: string, column: string, ddl: string) {
  const cols = sqlite.prepare(`PRAGMA table_info("${table}")`).all() as { name: string }[];
  if (!cols.some((c) => c.name === column)) sqlite.exec(`ALTER TABLE "${table}" ADD COLUMN ${ddl}`);
}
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
ensureColumn("GrowthStory", "titleEn", "titleEn TEXT");
ensureColumn("GrowthStory", "contentEn", "contentEn TEXT");
ensureColumn("GrowthStory", "tagsEn", "tagsEn TEXT");
ensureColumn("GrowthStory", "reported", "reported INTEGER NOT NULL DEFAULT 0");
ensureColumn("GrowthStory", "hidden", "hidden INTEGER NOT NULL DEFAULT 0");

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
sqlite.exec(SCHEMA_SQL);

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
}

interface NewUser {
  name: string;
  email: string;
  password: string;
  createdAt?: string;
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
  `INSERT INTO "User" (id, name, email, password, createdAt, updatedAt) VALUES (?, ?, ?, ?, ?, ?)`
);
const userByEmail = sqlite.prepare(`SELECT * FROM "User" WHERE email = ?`);
const userById = sqlite.prepare(`SELECT * FROM "User" WHERE id = ?`);
const userUpdatePassword = sqlite.prepare(`UPDATE "User" SET password = ?, updatedAt = ? WHERE id = ?`);
const userUpdatePlan = sqlite.prepare(`UPDATE "User" SET plan = ?, updatedAt = ? WHERE id = ?`);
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
  `INSERT INTO "CourseProgress" (id, userId, courseId, status, createdAt, updatedAt) VALUES (?, ?, ?, ?, ?, ?)`
);
const courseProgressUpdate = sqlite.prepare(
  `UPDATE "CourseProgress" SET status = ?, updatedAt = ? WHERE id = ?`
);
const growthStoryList = sqlite.prepare(`SELECT * FROM "GrowthStory" WHERE hidden = 0 ORDER BY createdAt DESC LIMIT ? OFFSET ?`);
const growthStoryCount = sqlite.prepare(`SELECT COUNT(*) AS c FROM "GrowthStory" WHERE hidden = 0`);
const growthStoryById = sqlite.prepare(`SELECT * FROM "GrowthStory" WHERE id = ?`);
const growthStoryReport = sqlite.prepare(`UPDATE "GrowthStory" SET reported = reported + 1 WHERE id = ?`);
const growthStoryHide = sqlite.prepare(`UPDATE "GrowthStory" SET hidden = 1 WHERE id = ?`);
const storyReportByPair = sqlite.prepare(`SELECT id FROM "StoryReport" WHERE storyId = ? AND userId = ?`);
const storyReportInsert = sqlite.prepare(`INSERT INTO "StoryReport" (id, storyId, userId, createdAt) VALUES (?, ?, ?, ?)`);
const growthStoryInsert = sqlite.prepare(
  `INSERT INTO "GrowthStory" (id, userId, title, content, tags, titleEn, contentEn, tagsEn, roleKey, createdAt) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
);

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
  };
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

export const db = {
  users: {
    findById(id: string) {
      return mapUser(userById.get(id) as Row | undefined);
    },
    findByEmail(email: string) {
      return mapUser(userByEmail.get(email) as Row | undefined);
    },
    create(user: NewUser): UserRecord {
      const id = generateId();
      const now = new Date().toISOString();
      userInsert.run(id, user.name, user.email, user.password, user.createdAt || now, now);
      return { ...user, id, plan: "free", createdAt: user.createdAt || now, updatedAt: now };
    },
    updatePassword(userId: string, password: string) {
      userUpdatePassword.run(password, new Date().toISOString(), userId);
    },
    updatePlan(userId: string, plan: "free" | "pro") {
      userUpdatePlan.run(plan, new Date().toISOString(), userId);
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
        ] as const;
        for (const [answerTable, assessmentTable] of pairs) {
          sqlite
            .prepare(`DELETE FROM "${answerTable}" WHERE assessmentId IN (SELECT id FROM "${assessmentTable}" WHERE userId = ?)`)
            .run(userId);
          sqlite.prepare(`DELETE FROM "${assessmentTable}" WHERE userId = ?`).run(userId);
        }
        sqlite.prepare(`DELETE FROM "CourseProgress" WHERE userId = ?`).run(userId);
        sqlite.prepare(`DELETE FROM "GrowthStory" WHERE userId = ?`).run(userId);
        sqlite.prepare(`DELETE FROM "StoryReport" WHERE userId = ?`).run(userId);
        sqlite.prepare(`DELETE FROM "ShareProfile" WHERE userId = ?`).run(userId);
        sqlite.prepare(`DELETE FROM "User" WHERE id = ?`).run(userId);
      });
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
      if (existing) {
        courseProgressUpdate.run(status, now, existing.id);
        return { ...existing, status, updatedAt: now };
      }
      const id = generateId();
      courseProgressInsert.run(id, userId, courseId, status, now, now);
      return { id, userId, courseId, status, createdAt: now, updatedAt: now };
    },
  },
  growthStories: {
    list(limit = 50, offset = 0) {
      return (growthStoryList.all(limit, offset) as Row[]).map((r) => mapGrowthStory(r) as GrowthStoryRecord);
    },
    count() {
      return (growthStoryCount.get() as Row).c as number;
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
};
