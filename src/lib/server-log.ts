import { appendFileSync, mkdirSync } from "fs";
import { join } from "path";

export function logEvent(event: string, meta: Record<string, unknown> = {}) {
  try {
    const dir = join(process.cwd(), "logs");
    mkdirSync(dir, { recursive: true });
    appendFileSync(
      join(dir, "app.log"),
      JSON.stringify({ at: new Date().toISOString(), event, ...meta }) + "\n",
      "utf8"
    );
  } catch {
    // Logging must never take the app down.
  }
}
