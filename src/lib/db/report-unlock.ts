import { generateId } from "../id.ts";
import { sqlite } from "../sqlite.ts";
import type { ReportUnlockRecord } from "../db.ts";

type Row = Record<string, unknown>;

function mapUnlock(r: Row | undefined): ReportUnlockRecord | null {
  if (!r) return null;
  return {
    id: String(r.id),
    userId: String(r.userId),
    reportKey: String(r.reportKey),
    token: String(r.token),
    source: String(r.source || "checkout"),
    createdAt: String(r.createdAt),
  };
}

export function createReportUnlockRepo() {
  const byPair = sqlite.prepare(
    `SELECT * FROM "ReportUnlock" WHERE userId = ? AND reportKey = ?`
  );
  const byUser = sqlite.prepare(
    `SELECT * FROM "ReportUnlock" WHERE userId = ? ORDER BY createdAt DESC`
  );
  const insert = sqlite.prepare(
    `INSERT OR IGNORE INTO "ReportUnlock" (id, userId, reportKey, token, source, createdAt)
     VALUES (?, ?, ?, ?, ?, ?)`
  );

  return {
    find(userId: string, reportKey: string) {
      return mapUnlock(byPair.get(userId, reportKey) as Row | undefined);
    },
    list(userId: string) {
      return (byUser.all(userId) as Row[]).map((r) => mapUnlock(r) as ReportUnlockRecord);
    },
    unlock(userId: string, reportKey: string, source = "checkout") {
      const id = generateId();
      const now = new Date().toISOString();
      insert.run(id, userId, reportKey, generateId().slice(0, 12), source, now);
      return mapUnlock(byPair.get(userId, reportKey) as Row | undefined) as ReportUnlockRecord;
    },
  };
}
