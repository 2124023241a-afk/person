import { DatabaseSync } from "node:sqlite";
import { join } from "path";

const email = process.argv[2];
const reportKey = process.argv[3] || "integrated";

if (!email) {
  console.error("Usage: node scripts/unlock-report.mjs <email> [integrated]");
  process.exit(1);
}

const db = new DatabaseSync(join(process.cwd(), "dev.db"));
const user = db.prepare(`SELECT id FROM "User" WHERE email = ?`).get(email);
if (!user) {
  console.error("No user found for", email);
  process.exit(1);
}

db.prepare(
  `INSERT OR IGNORE INTO "ReportUnlock" (id, userId, reportKey, token, source, createdAt)
   VALUES (?, ?, ?, ?, ?, ?)`
).run(
  `${user.id}-${reportKey}`,
  user.id,
  reportKey,
  reportKey,
  "manual",
  new Date().toISOString()
);
console.log(`Unlocked ${reportKey} for ${email}.`);
