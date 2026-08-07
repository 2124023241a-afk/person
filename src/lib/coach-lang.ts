export type CoachLang = "zh" | "en" | "ja";

export function coachLang(value: unknown): CoachLang {
  return value === "en" ? "en" : value === "ja" ? "ja" : "zh";
}
