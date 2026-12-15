export type AnalyticsConsent = "accepted" | "declined";

export function parseAnalyticsConsent(raw: string | null): AnalyticsConsent | null {
  if (raw === "accepted" || raw === "declined") return raw;
  if (!raw) return null;

  try {
    const parsed: unknown = JSON.parse(raw);
    return parsed === "accepted" || parsed === "declined" ? parsed : null;
  } catch {
    return null;
  }
}
