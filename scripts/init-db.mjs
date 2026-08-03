import { DatabaseSync } from "node:sqlite";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { SCHEMA_SQL } from "../src/lib/schema.ts";

const root = fileURLToPath(new URL("..", import.meta.url));
const dbPath = join(root, "dev.db");

const db = new DatabaseSync(dbPath);
db.exec("PRAGMA journal_mode = WAL");
db.exec("PRAGMA foreign_keys = ON");
db.exec(SCHEMA_SQL);
db.close();

console.log("Database initialized:", dbPath);
