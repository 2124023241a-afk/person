import test from "node:test";
import assert from "node:assert/strict";
import { DatabaseSync } from "node:sqlite";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { configureSqliteDatabase } from "../src/lib/sqlite-config.ts";

test("SQLite configuration enables WAL with a busy timeout for build workers", () => {
  const dir = mkdtempSync(join(tmpdir(), "mindquest-sqlite-"));
  const file = join(dir, "test.db");
  const db = new DatabaseSync(file);
  try {
    configureSqliteDatabase(db);
    assert.equal((db.prepare("PRAGMA journal_mode").get()).journal_mode, "wal");
    assert.ok((db.prepare("PRAGMA busy_timeout").get()).timeout >= 10000);
    assert.equal((db.prepare("PRAGMA foreign_keys").get()).foreign_keys, 1);
  } finally {
    db.close();
    rmSync(dir, { recursive: true, force: true });
  }
});
