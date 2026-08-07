import { sqlite } from "./sqlite.ts";

sqlite.exec(`
  CREATE TABLE IF NOT EXISTS "RateLimitBucket" (
    key TEXT PRIMARY KEY,
    count INTEGER NOT NULL,
    resetAt TEXT NOT NULL
  )
`);

const rateLimitGet = sqlite.prepare(`SELECT count, resetAt FROM "RateLimitBucket" WHERE key = ?`);
const rateLimitUpsert = sqlite.prepare(`
  INSERT INTO "RateLimitBucket" (key, count, resetAt) VALUES (?, ?, ?)
  ON CONFLICT(key) DO UPDATE SET count = excluded.count, resetAt = excluded.resetAt
`);
const rateLimitSweep = sqlite.prepare(`DELETE FROM "RateLimitBucket" WHERE resetAt <= ?`);

export function checkRateLimit(
  key: string,
  limit = 10,
  windowMs = 15 * 60 * 1000
): { allowed: boolean; retryAfter: number | null } {
  const now = Date.now();
  sqlite.exec("BEGIN IMMEDIATE");
  try {
    rateLimitSweep.run(String(now));
    const row = rateLimitGet.get(key) as { count: number; resetAt: string } | undefined;
    const active = Boolean(row && Number(row.resetAt) > now);
    const resetAt = active ? Number(row?.resetAt) : now + windowMs;
    const count = active ? Number(row?.count) + 1 : 1;
    rateLimitUpsert.run(key, count, String(resetAt));
    sqlite.exec("COMMIT");
    return {
      allowed: count <= limit,
      retryAfter: count > limit ? Math.max(1, Math.ceil((resetAt - now) / 1000)) : null,
    };
  } catch (err) {
    sqlite.exec("ROLLBACK");
    throw err;
  }
}

export function clientIp(req: Request): string {
  if (process.env.TRUST_PROXY !== "1") return "local";
  for (const header of ["x-forwarded-for", "x-real-ip", "cf-connecting-ip"]) {
    const value = req.headers.get(header);
    if (!value) continue;
    const ip = value.split(",")[0]?.trim();
    if (ip && ip !== "unknown" && ip !== "localhost") return ip;
  }
  return "unknown";
}
