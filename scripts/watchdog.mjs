// MindQuest supervisor: keeps the dev server alive on port 3005.
// Start once (manually, via the logon task, or by double-clicking start-server.bat
// flow) - it restarts the server automatically if it stops responding.
import { spawn, execFileSync } from "node:child_process";
import { appendFileSync, mkdirSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = fileURLToPath(new URL("..", import.meta.url));
const PORT = 3005;
const HEALTH_URL = `http://localhost:${PORT}`;
const CHECK_MS = 30000;
const BOOT_WAIT_MS = 60000;
let lastBackupCheck = 0;

function log(line) {
  try {
    mkdirSync(join(ROOT, "logs"), { recursive: true });
    appendFileSync(join(ROOT, "logs", "watchdog.log"), `[${new Date().toISOString()}] ${line}\n`, "utf8");
  } catch {
    // Logging must never crash the watchdog.
  }
}

function backupIfStale() {
  try {
    const dir = join(ROOT, "backups");
    mkdirSync(dir, { recursive: true });
    const entries = readdirSync(dir).map((n) => join(dir, n));
    const latest = entries.reduce((max, p) => {
      try {
        return Math.max(max, statSync(p).mtimeMs);
      } catch {
        return max;
      }
    }, 0);
    if (Date.now() - latest > 7 * 24 * 60 * 60 * 1000) {
      log("auto backup: no backup in 7 days, creating one");
      execFileSync(process.execPath, ["scripts/backup-db.mjs"], { cwd: ROOT, stdio: "ignore" });
      log("auto backup: done");
    }
  } catch (err) {
    log(`backup check failed: ${err instanceof Error ? err.message : String(err)}`);
  }
}

async function isUp() {
  try {
    const res = await fetch(HEALTH_URL, { signal: AbortSignal.timeout(4000) });
    if (res.status !== 200) return false;
    const html = await res.text();
    return html.includes("MindQuest");
  } catch {
    return false;
  }
}

// Force-kill whatever is currently listening on PORT (prevents zombie servers
// from blocking a restart). Only touches processes bound to our port.
function killPortOwner() {
  try {
    const out = execFileSync("netstat", ["-ano", "-p", "tcp"], { encoding: "utf8" });
    for (const line of out.split(/\r?\n/)) {
      if (line.includes(`:${PORT}`) && line.includes("LISTENING")) {
        const parts = line.trim().split(/\s+/);
        const pid = parts[parts.length - 1];
        if (pid && pid !== String(process.pid)) {
          try { process.kill(Number(pid), "SIGKILL"); } catch { /* already gone */ }
        }
      }
    }
  } catch { /* netstat unavailable */ }
}

function startServer() {
  const child = spawn(process.execPath, ["node_modules/next/dist/bin/next", "dev", "-p", String(PORT)], {
    cwd: ROOT,
    detached: true,
    stdio: "ignore",
    windowsHide: true,
  });
  child.unref();
  log(`watchdog started next dev (pid ${child.pid}) on port ${PORT}`);
}

log(`MindQuest supervisor on http://localhost:${PORT} (check every ${CHECK_MS / 1000}s)`);
while (true) {
  if (!(await isUp())) {
    log("server not responding - restarting");
    killPortOwner();
    await new Promise((r) => setTimeout(r, 1500));
    startServer();
    await new Promise((r) => setTimeout(r, BOOT_WAIT_MS));
  }
  if (Date.now() - lastBackupCheck > 60 * 60 * 1000) {
    lastBackupCheck = Date.now();
    backupIfStale();
  }
  await new Promise((r) => setTimeout(r, CHECK_MS));
}
