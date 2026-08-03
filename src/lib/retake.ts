export const RETEST_WINDOW_DAYS = 30;

export interface RetakeInfo {
  allowed: boolean;
  retryAt: string | null;
  retryInDays: number;
}

export function getRetakeInfo(
  lastCompletedAt: string | null,
  isPro: boolean,
  now: Date = new Date(),
  windowDays: number = RETEST_WINDOW_DAYS
): RetakeInfo {
  if (isPro || !lastCompletedAt) return { allowed: true, retryAt: null, retryInDays: 0 };
  const retryAt = new Date(new Date(lastCompletedAt).getTime() + windowDays * 24 * 60 * 60 * 1000);
  return {
    allowed: now >= retryAt,
    retryAt: retryAt.toISOString(),
    retryInDays: Math.max(0, Math.ceil((retryAt.getTime() - now.getTime()) / (24 * 60 * 60 * 1000))),
  };
}
