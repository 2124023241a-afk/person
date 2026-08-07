import { DatabaseSync } from "node:sqlite";
import { join } from "path";

const email = process.argv[2];
const days = Number(process.argv[3] || 7);

if (!email) {
  console.error("Usage: node scripts/start-trial.mjs <email> [days]");
  process.exit(1);
}

const db = new DatabaseSync(join(process.cwd(), "dev.db"));
const endsAt = new Date(Date.now() + days * 24 * 60 * 60 * 1000).toISOString();
const result = db
  .prepare(`UPDATE "User" SET plan = 'pro', trialEndsAt = ?, updatedAt = ? WHERE email = ?`)
  .run(endsAt, new Date().toISOString(), email);

if (result.changes === 0) {
  console.error("No user found for", email);
  process.exit(1);
}

console.log(`Started ${days}-day Pro trial for ${email} until ${endsAt}.`);
