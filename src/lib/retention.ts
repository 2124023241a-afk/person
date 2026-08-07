import { dateKey, shiftDateKey } from "./growth.ts";

export interface CohortUser {
  id: string;
  createdAt: string;
}

export interface CohortActivity {
  userId: string;
  day: string;
}

export interface CohortRow {
  cohort: string;
  signups: number;
  weeks: number[];
}

function mondayOf(date: Date): string {
  const day = (date.getDay() + 6) % 7;
  return dateKey(new Date(date.getFullYear(), date.getMonth(), date.getDate() - day));
}

export function computeCohortRetention(
  users: CohortUser[],
  activities: CohortActivity[],
  weeks = 6
): CohortRow[] {
  const byCohort = new Map<string, string[]>();
  for (const user of users) {
    const key = mondayOf(new Date(user.createdAt));
    const ids = byCohort.get(key) || [];
    ids.push(user.id);
    byCohort.set(key, ids);
  }
  const activeByUser = new Map<string, Set<string>>();
  for (const activity of activities) {
    const set = activeByUser.get(activity.userId) || new Set<string>();
    set.add(activity.day);
    activeByUser.set(activity.userId, set);
  }

  const sortedKeys = [...byCohort.keys()].sort().slice(-8);
  const rows: CohortRow[] = [];
  for (const key of sortedKeys) {
    const ids = byCohort.get(key) || [];
    const userSet = new Set(ids);
    const weeksActive: number[] = [];
    for (let w = 0; w < weeks; w++) {
      const start = shiftDateKey(key, w * 7);
      const end = shiftDateKey(key, w * 7 + 6);
      let active = 0;
      for (const id of ids) {
        const days = activeByUser.get(id);
        if (!days) continue;
        for (const day of days) {
          if (day >= start && day <= end) {
            active += 1;
            break;
          }
        }
      }
      weeksActive.push(active);
    }
    rows.push({ cohort: key, signups: userSet.size, weeks: weeksActive });
  }
  return rows;
}

export function computeActivation7(
  users: CohortUser[],
  firstAssessmentAt: Record<string, string>
): number {
  let activated = 0;
  for (const user of users) {
    const firstAt = firstAssessmentAt[user.id];
    if (!firstAt) continue;
    const diff = (new Date(firstAt).getTime() - new Date(user.createdAt).getTime()) / 86400000;
    if (diff >= 0 && diff <= 7) activated += 1;
  }
  return activated;
}
