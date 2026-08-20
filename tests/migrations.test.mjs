import { test } from "node:test";
import assert from "node:assert/strict";

process.env.DB_PATH = ":memory:";

const { db } = await import("../src/lib/db.ts");
const { runMigrations } = await import("../src/lib/migrations.ts");
const { sqlite } = await import("../src/lib/sqlite.ts");

test("migrations: baseline is recorded exactly once", () => {
  const applied = db.migrations.applied();
  assert.ok(applied.includes("001-baseline"));
  assert.ok(applied.includes("002-validation-and-analytics"));
  assert.ok(applied.includes("003-validation-retest"));
  assert.ok(applied.includes("004-featured-stories"));
  assert.ok(applied.includes("005-character-strengths"));
  assert.ok(applied.includes("006-validation-enterprise"));
  assert.ok(applied.includes("007-n-back"));
  assert.ok(applied.includes("008-processing-speed"));
  assert.ok(applied.includes("009-task-switching"));
  assert.ok(applied.includes("010-portfolio-evidence"));
  assert.ok(applied.includes("011-user-goal"));
  assert.ok(applied.includes("012-jungian-cognitive"));
  assert.ok(applied.includes("013-course-ratings"));
  assert.ok(applied.includes("014-course-quiz-results"));
  assert.ok(applied.includes("015-course-reviews"));
  assert.ok(applied.includes("016-coach-weekly-reports"));
  assert.ok(applied.includes("017-report-unlocks"));
  assert.ok(applied.includes("018-creem-columns"));
  assert.ok(applied.includes("019-privacy-requests"));
  assert.deepEqual(db.migrations.applied(), applied);

  const userColumns = sqlite.prepare(`PRAGMA table_info("User")`).all().map((column) => column.name);
  assert.ok(userColumns.includes("creemCustomerId"));
  assert.ok(userColumns.includes("creemSubscriptionId"));
  assert.ok(userColumns.includes("creemStatus"));
  const tables = sqlite.prepare(`SELECT name FROM sqlite_master WHERE type = 'table'`).all().map((table) => table.name);
  assert.ok(tables.includes("PrivacyRequest"));
});

test("migrations: new migrations run once and are skipped on later starts", () => {
  const marker = "900-test-marker";
  const first = runMigrations(sqlite, [
    {
      id: marker,
      up(s) {
        s.exec(`CREATE TABLE IF NOT EXISTS "MigrationProbe" (id TEXT PRIMARY KEY)`);
      },
    },
  ]);
  assert.deepEqual(first, [marker]);
  const second = runMigrations(sqlite, [
    {
      id: marker,
      up() {
        throw new Error("must not run twice");
      },
    },
  ]);
  assert.deepEqual(second, []);
});
