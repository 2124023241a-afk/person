export const SHARE_MAX_AGE_MS = 90 * 24 * 60 * 60 * 1000;

export interface ShareRecordLike {
  createdAt: string;
  expiresAt: string | null;
}

export function resolveShareExpiry(share: ShareRecordLike): string {
  if (share.expiresAt) return share.expiresAt;
  return new Date(new Date(share.createdAt).getTime() + SHARE_MAX_AGE_MS).toISOString();
}

export function isShareExpired(share: ShareRecordLike, now = new Date()): boolean {
  return new Date(resolveShareExpiry(share)).getTime() <= now.getTime();
}
