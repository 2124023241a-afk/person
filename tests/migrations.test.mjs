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
  assert.deepEqual(db.migrations.applied(), applied);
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
