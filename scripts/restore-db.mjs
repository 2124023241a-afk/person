import { copyFileSync, existsSync } from "node:fs";
import { basename, join, resolve, sep } from "node:path";

const root = resolve(process.cwd());
const backupsDir = resolve(root, "backups");
const arg = process.argv[2];
if (!arg) {
  console.error("Usage: node scripts/restore-db.mjs backups/<timestamp>/dev.db");
  process.exit(1);
}
const source = resolve(root, arg);
if (!source.startsWith(backupsDir + sep)) {
  console.error(`Refusing to restore from outside backups/: ${source}`);
  process.exit(1);
}
if (!existsSync(source)) {
  console.error(`Backup file not found: ${source}`);
  process.exit(1);
}

const target = join(root, basename(source));
copyFileSync(source, target);
console.log(`Restored ${target}`);
console.log("Restart MindQuest for the restored database to take effect.");
