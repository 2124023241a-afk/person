import { generateId } from "../id.ts";
import { sqlite } from "../sqlite.ts";

type Row = Record<string, unknown>;

export type ValidationStatus = "draft" | "needs_data" | "reviewed" | "expert_reviewed";

export interface ValidationReviewRecord {
  assessmentKey: string;
  status: ValidationStatus;
  reliability: number | null;
  sampleSize: number | null;
  retestReliability: number | null;
  retestPairs: number | null;
  sampleComposition: string;
  enterpriseReady: boolean;
  reviewer: string;
  notes: string;
  updatedAt: string;
}

function mapValidation(r: Row | undefined): ValidationReviewRecord | null {
  if (!r) return null;
  const status = String(r.status || "draft");
  return {
    assessmentKey: String(r.assessmentKey),
    status: status === "needs_data" || status === "reviewed" || status === "expert_reviewed" ? status : "draft",
    reliability: r.reliability != null ? Number(r.reliability) : null,
    sampleSize: r.sampleSize != null ? Number(r.sampleSize) : null,
    retestReliability: r.retestReliability != null ? Number(r.retestReliability) : null,
    retestPairs: r.retestPairs != null ? Number(r.retestPairs) : null,
    sampleComposition: String(r.sampleComposition || ""),
    enterpriseReady: Boolean(r.enterpriseReady) || r.enterpriseReady === 1,
    reviewer: String(r.reviewer || ""),
    notes: String(r.notes || ""),
    updatedAt: String(r.updatedAt),
  };
}

export const validationRepo = {
  list(): ValidationReviewRecord[] {
    const rows = sqlite.prepare(`SELECT * FROM "ValidationReview" ORDER BY assessmentKey`).all() as Row[];
    return rows.map((r) => mapValidation(r) as ValidationReviewRecord);
  },
  findByKey(key: string): ValidationReviewRecord | null {
    const row = sqlite.prepare(`SELECT * FROM "ValidationReview" WHERE assessmentKey = ?`).get(key) as Row | undefined;
    return mapValidation(row);
  },
  upsert(input: {
    assessmentKey: string;
    status: ValidationStatus;
    reliability: number | null;
    sampleSize: number | null;
    retestReliability: number | null;
    retestPairs: number | null;
    sampleComposition: string;
    enterpriseReady?: boolean;
    reviewer: string;
    notes: string;
  }): ValidationReviewRecord {
    const now = new Date().toISOString();
    sqlite
      .prepare(
        `INSERT INTO "ValidationReview" (id, assessmentKey, status, reliability, sampleSize, retestReliability, retestPairs, sampleComposition, enterpriseReady, reviewer, notes, updatedAt)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
         ON CONFLICT("assessmentKey") DO UPDATE SET
           status = excluded.status,
           reliability = excluded.reliability,
           sampleSize = excluded.sampleSize,
           retestReliability = excluded.retestReliability,
           retestPairs = excluded.retestPairs,
           sampleComposition = excluded.sampleComposition,
           enterpriseReady = excluded.enterpriseReady,
           reviewer = excluded.reviewer,
           notes = excluded.notes,
           updatedAt = excluded.updatedAt`
      )
      .run(
        generateId(),
        input.assessmentKey,
        input.status,
        input.reliability,
        input.sampleSize,
        input.retestReliability,
        input.retestPairs,
        input.sampleComposition,
        input.enterpriseReady === false ? 0 : 1,
        input.reviewer,
        input.notes,
        now
      );
    return {
      assessmentKey: input.assessmentKey,
      status: input.status,
      reliability: input.reliability,
      sampleSize: input.sampleSize,
      retestReliability: input.retestReliability,
      retestPairs: input.retestPairs,
      sampleComposition: input.sampleComposition,
      enterpriseReady: input.enterpriseReady !== false,
      reviewer: input.reviewer,
      notes: input.notes,
      updatedAt: now,
    };
  },
};
