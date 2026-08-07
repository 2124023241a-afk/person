export function isModeratorEmail(email: string, configured: string): boolean {
  const target = email.trim().toLowerCase();
  if (!target) return false;
  return configured
    .split(",")
    .map((raw) => raw.trim().toLowerCase())
    .filter(Boolean)
    .includes(target);
}

export function moderatorEmails(): string[] {
  return (process.env.MODERATOR_EMAILS || "")
    .split(",")
    .map((raw) => raw.trim().toLowerCase())
    .filter(Boolean);
}

export function isModerator(session: { email: string } | null): boolean {
  return Boolean(session && isModeratorEmail(session.email, process.env.MODERATOR_EMAILS || ""));
}
