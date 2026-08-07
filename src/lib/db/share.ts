import { generateId } from "../id.ts";
import { sqlite } from "../sqlite.ts";
import { transaction } from "../assessment-repo.ts";
import type { ShareRecord } from "../db.ts";

type Row = Record<string, unknown>;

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

export function createShareRepo() {
  const shareByToken = sqlite.prepare(`SELECT * FROM "ShareProfile" WHERE token = ?`);
  const shareByUser = sqlite.prepare(`SELECT * FROM "ShareProfile" WHERE userId = ? ORDER BY createdAt DESC LIMIT 1`);
  const shareInsert = sqlite.prepare(
    `INSERT INTO "ShareProfile" (id, userId, token, createdAt, expiresAt) VALUES (?, ?, ?, ?, ?)`
  );
  const shareDeleteByUser = sqlite.prepare(`DELETE FROM "ShareProfile" WHERE userId = ?`);

  return {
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
  };
}
