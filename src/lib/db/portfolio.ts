import { generateId } from "../id.ts";
import { sqlite } from "../sqlite.ts";
import { transaction } from "../assessment-repo.ts";

type Row = Record<string, unknown>;

export type EvidenceType = "project" | "certification" | "publication" | "artefact" | "work-sample";

export interface PortfolioEvidenceRecord {
  id: string;
  userId: string;
  title: string;
  description: string;
  evidenceType: EvidenceType;
  evidenceUrl: string;
  roleKey: string;
  abilityTags: string[];
  monthsActive: number;
  outcome: string;
  sourceNote: string;
  createdAt: string;
  updatedAt: string;
}

function parseTags(value: unknown): string[] {
  if (typeof value !== "string" || !value.trim()) return [];
  return value
    .split(",")
    .map((tag) => tag.trim())
    .filter(Boolean)
    .slice(0, 12);
}

function mapPortfolio(r: Row | undefined): PortfolioEvidenceRecord | null {
  if (!r) return null;
  return {
    id: String(r.id),
    userId: String(r.userId),
    title: String(r.title),
    description: String(r.description || ""),
    evidenceType: String(r.evidenceType || "project") as EvidenceType,
    evidenceUrl: String(r.evidenceUrl || ""),
    roleKey: String(r.roleKey || ""),
    abilityTags: parseTags(r.abilityTags),
    monthsActive: Number(r.monthsActive) || 0,
    outcome: String(r.outcome || ""),
    sourceNote: String(r.sourceNote || ""),
    createdAt: String(r.createdAt),
    updatedAt: String(r.updatedAt),
  };
}

export function createPortfolioRepo() {
  const findById = sqlite.prepare(`SELECT * FROM "PortfolioEvidence" WHERE id = ?`);
  const findByUser = sqlite.prepare(`SELECT * FROM "PortfolioEvidence" WHERE userId = ? ORDER BY updatedAt DESC`);

  return {
    list(userId: string): PortfolioEvidenceRecord[] {
      return (findByUser.all(userId) as Row[]).map((r) => mapPortfolio(r)).filter((r): r is PortfolioEvidenceRecord => Boolean(r));
    },
    findByIdForUser(id: string, userId: string): PortfolioEvidenceRecord | null {
      const row = findById.get(id) as Row | undefined;
      const record = mapPortfolio(row);
      return record && record.userId === userId ? record : null;
    },
    create(input: {
      userId: string;
      title: string;
      description: string;
      evidenceType: EvidenceType;
      evidenceUrl: string;
      roleKey: string;
      abilityTags: string[];
      monthsActive: number;
      outcome: string;
      sourceNote: string;
    }): PortfolioEvidenceRecord {
      const now = new Date().toISOString();
      const id = generateId();
      const tags = (input.abilityTags || []).filter(Boolean).slice(0, 12).join(",");
      transaction(() => {
        sqlite
          .prepare(
            `INSERT INTO "PortfolioEvidence" (id, userId, title, description, evidenceType, evidenceUrl, roleKey, abilityTags, monthsActive, outcome, sourceNote, createdAt, updatedAt)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
          )
          .run(id, input.userId, input.title, input.description, input.evidenceType, input.evidenceUrl, input.roleKey, tags, input.monthsActive, input.outcome, input.sourceNote, now, now);
      });
      return {
        id,
        userId: input.userId,
        title: input.title,
        description: input.description,
        evidenceType: input.evidenceType,
        evidenceUrl: input.evidenceUrl,
        roleKey: input.roleKey,
        abilityTags: input.abilityTags,
        monthsActive: input.monthsActive,
        outcome: input.outcome,
        sourceNote: input.sourceNote,
        createdAt: now,
        updatedAt: now,
      };
    },
    update(id: string, userId: string, changes: Partial<PortfolioEvidenceRecord>): PortfolioEvidenceRecord | null {
      const existing = this.findByIdForUser(id, userId);
      if (!existing) return null;
      const next = {
        title: changes.title ?? existing.title,
        description: changes.description ?? existing.description,
        evidenceType: changes.evidenceType ?? existing.evidenceType,
        evidenceUrl: changes.evidenceUrl ?? existing.evidenceUrl,
        roleKey: changes.roleKey ?? existing.roleKey,
        abilityTags: Array.isArray(changes.abilityTags) ? changes.abilityTags : existing.abilityTags,
        monthsActive: changes.monthsActive ?? existing.monthsActive,
        outcome: changes.outcome ?? existing.outcome,
        sourceNote: changes.sourceNote ?? existing.sourceNote,
      };
      const updatedAt = new Date().toISOString();
      transaction(() => {
        sqlite
          .prepare(
            `UPDATE "PortfolioEvidence"
             SET title = ?, description = ?, evidenceType = ?, evidenceUrl = ?, roleKey = ?, abilityTags = ?, monthsActive = ?, outcome = ?, sourceNote = ?, updatedAt = ?
             WHERE id = ? AND userId = ?`
          )
          .run(
            next.title,
            next.description,
            next.evidenceType,
            next.evidenceUrl,
            next.roleKey,
            next.abilityTags.filter(Boolean).slice(0, 12).join(","),
            next.monthsActive,
            next.outcome,
            next.sourceNote,
            updatedAt,
            id,
            userId
          );
      });
      return { ...existing, ...next, updatedAt };
    },
    remove(id: string, userId: string): boolean {
      const existing = this.findByIdForUser(id, userId);
      if (!existing) return false;
      transaction(() => {
        sqlite.prepare(`DELETE FROM "PortfolioEvidence" WHERE id = ? AND userId = ?`).run(id, userId);
      });
      return true;
    },
  };
}
