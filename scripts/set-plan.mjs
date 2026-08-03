import { DatabaseSync } from "node:sqlite";
import { join } from "path";

const email = process.argv[2];
const plan = process.argv[3] || "pro";

if (!email) {
  console.error("Usage: node scripts/set-plan.mjs <email> [pro|free]");
  process.exit(1);
}
if (!["pro", "free"].includes(plan)) {
  console.error("plan must be either 'pro' or 'free'");
  process.exit(1);
}

const db = new DatabaseSync(join(process.cwd(), "dev.db"));
const result = db
  .prepare(`UPDATE "User" SET plan = ?, updatedAt = ? WHERE email = ?`)
  .run(plan, new Date().toISOString(), email);

if (result.changes === 0) {
  console.error("No user found for", email);
  process.exit(1);
}

console.log(`Set ${email} to ${plan}.`);
