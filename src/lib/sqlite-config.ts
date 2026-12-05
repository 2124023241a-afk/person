import type { DatabaseSync } from "node:sqlite";

export function configureSqliteDatabase(db: DatabaseSync) {
  // Next build workers initialize the storage module concurrently.
  db.exec("PRAGMA busy_timeout = 15000");
  db.exec("PRAGMA journal_mode = WAL");
  db.exec("PRAGMA foreign_keys = ON");
}
