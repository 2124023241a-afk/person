import type { DatabaseSync } from "node:sqlite";

export interface Migration {
  id: string;
  up: (sqlite: DatabaseSync) => void;
}

export function runMigrations(sqlite: DatabaseSync, migrations: Migration[]): string[] {
  sqlite.exec(`
    CREATE TABLE IF NOT EXISTS "SchemaMigration" (
      id TEXT PRIMARY KEY,
      appliedAt TEXT NOT NULL
    )
  `);
  const appliedRows = sqlite.prepare(`SELECT id FROM "SchemaMigration"`).all() as { id: string }[];
  const applied = new Set(appliedRows.map((row) => String(row.id)));
  const insert = sqlite.prepare(`INSERT OR IGNORE INTO "SchemaMigration" (id, appliedAt) VALUES (?, ?)`);
  const ran: string[] = [];

  for (const migration of migrations) {
    if (applied.has(migration.id)) continue;
    // Serialize schema changes so concurrent workers cannot apply the same
    // migration twice (for example during parallel Next.js page-data builds).
    sqlite.exec("BEGIN IMMEDIATE");
    try {
      const alreadyApplied = sqlite.prepare(`SELECT id FROM "SchemaMigration" WHERE id = ?`).get(migration.id);
      if (alreadyApplied) {
        sqlite.exec("COMMIT");
        continue;
      }
      migration.up(sqlite);
      insert.run(migration.id, new Date().toISOString());
      sqlite.exec("COMMIT");
      ran.push(migration.id);
    } catch (error) {
      sqlite.exec("ROLLBACK");
      throw error;
    }
  }
  return ran;
}
