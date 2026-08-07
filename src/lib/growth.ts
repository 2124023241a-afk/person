export const GOAL_TITLE_MAX = 120;
export const GOAL_TARGET_DATE_MAX = 10;

export function dateKey(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function shiftDateKey(key: string, days: number): string {
  const [y, m, d] = key.split("-").map(Number);
  return dateKey(new Date(y, m - 1, d + days));
}

// A streak counts consecutive local calendar days with growth activity.
// A streak that ended yesterday is preserved until the end of today, so a
// missed day does not immediately reset a user who has not acted yet today.
export function computeStreak(activityDays: string[], now = new Date()): number {
  const active = new Set(activityDays);
  const today = dateKey(now);
  let cursor = active.has(today) ? today : shiftDateKey(today, -1);
  if (!active.has(cursor)) return 0;
  let streak = 0;
  while (active.has(cursor)) {
    streak += 1;
    cursor = shiftDateKey(cursor, -1);
  }
  return streak;
}

export function normalizeGoalTitle(raw: string): string {
  return raw.trim().replace(/\s+/g, " ").slice(0, GOAL_TITLE_MAX);
}

export function isValidTargetDate(raw: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(raw)) return false;
  const [y, m, d] = raw.split("-").map(Number);
  const date = new Date(y, m - 1, d);
  return date.getFullYear() === y && date.getMonth() === m - 1 && date.getDate() === d;
}
