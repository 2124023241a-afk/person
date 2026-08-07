// Exports the local SQLite database into a portable JSON dump that can be
// transformed and imported into PostgreSQL. See docs/SCALING.md.
import { DatabaseSync } from "node:sqlite";
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const dbPath = process.env.DB_PATH || join(process.cwd(), "dev.db");
const outPath = process.argv[2] || join(process.cwd(), "postgres-migration.json");
const sqlite = new DatabaseSync(dbPath);

const tableRows = sqlite.prepare(
  `SELECT name FROM sqlite_master WHERE type = 'table' AND name NOT LIKE 'sqlite_%' ORDER BY name`
).all() ?? [];
const tables = {};
let totalRows = 0;

for (const row of tableRows) {
  const table = String(row.name);
  const rows = sqlite.prepare(`SELECT * FROM "${table}"`).all() ?? [];
  tables[table] = rows;
  totalRows += rows.length;
}

mkdirSync(join(process.cwd(), "backups"), { recursive: true });
writeFileSync(outPath, JSON.stringify({ exportedAt: new Date().toISOString(), tables }, null, 2), "utf8");

console.log(`Exported ${Object.keys(tables).length} tables / ${totalRows} rows to ${outPath}`);
console.log("Next: transform booleans/timestamps for PostgreSQL and import with pg_dump or a migration runner.");
