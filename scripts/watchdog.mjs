// MindQuest supervisor: keeps the dev server alive on port 3005.
// Start once (manually, via the logon task, or by double-clicking start-server.bat
// flow) - it restarts the server automatically if it stops responding.
import { spawn, execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const ROOT = fileURLToPath(new URL("..", import.meta.url));
const PORT = 3005;
const HEALTH_URL = `http://localhost:${PORT}`;
const CHECK_MS = 30000;
const BOOT_WAIT_MS = 60000;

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
  console.log(`[${new Date().toISOString()}] watchdog started next dev (pid ${child.pid}) on port ${PORT}`);
}

console.log(`[watchdog] MindQuest supervisor on http://localhost:${PORT} (check every ${CHECK_MS / 1000}s)`);
while (true) {
  if (!(await isUp())) {
    console.log(`[${new Date().toISOString()}] server not responding - restarting`);
    killPortOwner();
    await new Promise((r) => setTimeout(r, 1500));
    startServer();
    await new Promise((r) => setTimeout(r, BOOT_WAIT_MS));
  }
  await new Promise((r) => setTimeout(r, CHECK_MS));
}
