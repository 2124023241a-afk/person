import { test } from "node:test";
import assert from "node:assert/strict";

process.env.DB_PATH = ":memory:";

const { db } = await import("../src/lib/db.ts");
const { runMigrations } = await import("../src/lib/migrations.ts");
const { sqlite } = await import("../src/lib/sqlite.ts");

test("migrations: baseline is recorded exactly once", () => {
  const applied = db.migrations.applied();
  assert.ok(applied.includes("001-baseline"));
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
