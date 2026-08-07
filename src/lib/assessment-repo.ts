import { trackEvent } from "./analytics.ts";
import { dateKey } from "./growth.ts";
import { generateId } from "./id.ts";
import { storage } from "./sqlite.ts";

type Row = Record<string, unknown>;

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

export interface AssessmentRecordBase {
  id: string;
  userId: string;
  createdAt: string;
  completed: boolean;
  quality: unknown;
}

export interface AssessmentRepo<T extends AssessmentRecordBase> {
  findLatest(userId: string): T | null;
  findAll(userId: string): T[];
  save(assessment: Record<string, unknown>, answers: AnswerRow[]): SavedAssessment;
  update(id: string, changes: Record<string, unknown>): void;
  countAll(): number;
  percentileOf(col: string, value: number): number | null;
}

export interface AssessmentSimpleRepo<T extends AssessmentRecordBase> {
  findLatest(userId: string): T | null;
  findAll(userId: string): T[];
  save(input: Record<string, unknown>): T;
  countAll(): number;
  percentileOf(col: string, value: number): number | null;
}

function bool(v: unknown): boolean {
  return v === 1 || v === true;
}

function toDb(v: unknown): unknown {
  return typeof v === "boolean" ? (v ? 1 : 0) : v;
}

export function transaction<T>(fn: () => T): T {
  storage.exec("BEGIN IMMEDIATE");
  try {
    const result = fn();
    storage.exec("COMMIT");
    return result;
  } catch (err) {
    storage.exec("ROLLBACK");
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

export function touchGrowthActivity(userId: string, at = new Date()): void {
  const day = dateKey(at);
  const existing = storage
    .prepare(`SELECT id FROM "GrowthActivity" WHERE userId = ? AND day = ?`)
    .get(userId, day) as Row | undefined;
  if (existing) return;
  storage
    .prepare(`INSERT OR IGNORE INTO "GrowthActivity" (id, userId, day, kind, createdAt) VALUES (?, ?, ?, ?, ?)`)
    .run(generateId(), userId, day, "growth", at.toISOString());
}

export function createRepo<T extends AssessmentRecordBase>(
  table: string,
  answerTable: string,
  cols: string[],
  answerCols: string[] = []
): AssessmentRepo<T> {
  const insertCols = ["id", "userId", "createdAt", "completed", "quality", ...cols];
  const insert = storage.prepare(
    `INSERT INTO "${table}" (${insertCols.map((c) => `"${c}"`).join(", ")}) VALUES (${insertCols.map(() => "?").join(", ")})`
  );
  const answerInsertCols = ["id", "assessmentId", "questionId", "dimension", "score", ...answerCols];
  const insertAnswer = storage.prepare(
    `INSERT INTO "${answerTable}" (${answerInsertCols.map((c) => `"${c}"`).join(", ")}) VALUES (${answerInsertCols.map(() => "?").join(", ")})`
  );
  const findLatest = storage.prepare(
    `SELECT * FROM "${table}" WHERE userId = ? AND completed = 1 ORDER BY createdAt DESC, rowid DESC LIMIT 1`
  );
  const findAll = storage.prepare(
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
      if (assessment.completed) {
        touchGrowthActivity(String(assessment.userId), new Date(createdAt));
        trackEvent("assessment_completed", {
          userId: String(assessment.userId),
          meta: { assessment: table },
        });
      }
      return { ...assessment, id, createdAt };
    },
    update(id: string, changes: Record<string, unknown>) {
      const keys = Object.keys(changes).filter((k) => k !== "id");
      if (!keys.length) return;
      const sets = keys.map((k) => `"${k}" = ?`).join(", ");
      const stmt = storage.prepare(`UPDATE "${table}" SET ${sets} WHERE id = ?`);
      transaction(() => stmt.run(...keys.map((k) => (k === "quality" ? JSON.stringify(changes[k]) : toDb(changes[k]))), id));
    },
    countAll() {
      return (storage.prepare(`SELECT COUNT(*) AS c FROM "${table}" WHERE completed = 1`).get() as Row).c as number;
    },
    percentileOf(col: string, value: number) {
      const total = this.countAll();
      if (total < 2) return null;
      const below = (storage.prepare(`SELECT COUNT(*) AS c FROM "${table}" WHERE completed = 1 AND "${col}" < ?`).get(value) as Row).c as number;
      return Math.round((below / total) * 100);
    },
  };
}

export function createSimpleRepo<T extends AssessmentRecordBase>(table: string, cols: string[]): AssessmentSimpleRepo<T> {
  const insertCols = ["id", "userId", "createdAt", "completed", "quality", ...cols];
  const insert = storage.prepare(
    `INSERT INTO "${table}" (${insertCols.map((c) => `"${c}"`).join(", ")}) VALUES (${insertCols.map(() => "?").join(", ")})`
  );
  const findLatest = storage.prepare(
    `SELECT * FROM "${table}" WHERE userId = ? AND completed = 1 ORDER BY createdAt DESC, rowid DESC LIMIT 1`
  );
  const findAll = storage.prepare(
    `SELECT * FROM "${table}" WHERE userId = ? AND completed = 1 ORDER BY createdAt DESC, rowid DESC`
  );

  function serializeQuality(quality: unknown): string | null {
    if (quality == null) return null;
    return typeof quality === "string" ? quality : JSON.stringify(quality);
  }

  return {
    findLatest(userId: string) {
      return mapAssessment<T>(findLatest.get(userId) as Row | undefined);
    },
    findAll(userId: string) {
      return (findAll.all(userId) as Row[]).map((r) => mapAssessment<T>(r) as T);
    },
    save(input: Record<string, unknown>) {
      const id = typeof input.id === "string" ? input.id : generateId();
      const createdAt = typeof input.createdAt === "string" ? input.createdAt : new Date().toISOString();
      const row = [
        id,
        input.userId,
        createdAt,
        toDb(input.completed ?? true),
        serializeQuality(input.quality),
        ...cols.map((c) => input[c] ?? null),
      ];
      transaction(() => insert.run(...row));
      touchGrowthActivity(String(input.userId), new Date(createdAt));
      if (input.completed !== false) {
        trackEvent("assessment_completed", {
          userId: String(input.userId),
          meta: { assessment: table },
        });
      }
      return { ...input, id, createdAt } as T;
    },
    countAll() {
      return (storage.prepare(`SELECT COUNT(*) AS c FROM "${table}" WHERE completed = 1`).get() as Row).c as number;
    },
    percentileOf(col: string, value: number) {
      const total = this.countAll();
      if (total < 2) return null;
      const below = (storage.prepare(`SELECT COUNT(*) AS c FROM "${table}" WHERE completed = 1 AND "${col}" < ?`).get(value) as Row).c as number;
      return Math.round((below / total) * 100);
    },
  };
}
