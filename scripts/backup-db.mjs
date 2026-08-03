import { copyFileSync, existsSync, mkdirSync } from "node:fs";
import { join, resolve, sep } from "node:path";

const root = resolve(process.cwd());
const stamp = new Date().toISOString().replace(/[:.]/g, "-");
const dir = join(root, "backups", stamp);
mkdirSync(dir, { recursive: true });

const files = ["dev.db", "dev.db-wal", "dev.db-shm"];
let copied = 0;
for (const name of files) {
  const src = join(root, name);
  if (!existsSync(src)) continue;
  const target = join(dir, name);
  if (target === src || !target.startsWith(dir + sep)) throw new Error(`Refusing to copy ${target}`);
  copyFileSync(src, target);
  copied++;
}
if (copied === 0) {
  console.log("No database files found; nothing to back up.");
} else {
  console.log(`Backup created at ${dir} (${copied} file(s)).`);
}
