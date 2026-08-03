import { unlinkSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const dbPath = join(root, "dev.db");

for (const suffix of ["", "-shm", "-wal"]) {
  try { unlinkSync(dbPath + suffix); } catch { /* file does not exist */ }
}

// init-db.mjs recreates the database from the canonical schema.
await import("./init-db.mjs");
console.log("Database reset:", dbPath);
