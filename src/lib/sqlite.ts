import { DatabaseSync } from "node:sqlite";
import { join } from "path";

export const dbPath = process.env.DB_PATH || join(process.cwd(), "dev.db");
export const sqlite = new DatabaseSync(dbPath);

sqlite.exec("PRAGMA journal_mode = WAL");
sqlite.exec("PRAGMA foreign_keys = ON");
sqlite.exec("PRAGMA busy_timeout = 5000");
