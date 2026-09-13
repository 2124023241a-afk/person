import { logEvent } from "./server-log";

export interface ResetEmailConfig {
  host: string;
  port: number;
  secure: boolean;
  user?: string;
  pass?: string;
  from: string;
}

export function resetEmailConfig(
  env: Record<string, string | undefined> = process.env
): ResetEmailConfig | null {
  const host = env.SMTP_HOST?.trim();
  if (!host) return null;
  return {
    host,
    port: Number(env.SMTP_PORT) || 587,
    secure: env.SMTP_SECURE === "1",
    user: env.SMTP_USER?.trim() || undefined,
    pass: env.SMTP_PASS,
    from: env.RESET_FROM_EMAIL?.trim() || `MindQuest <no-reply@${host}>`,
  };
}

export async function sendPasswordResetEmail(
  email: string,
  resetUrl: string
): Promise<boolean> {
  const config = resetEmailConfig();
  if (!config) return false;
  const nodemailer = (await import("nodemailer")).default;
  const transporter = nodemailer.createTransport({
    host: config.host,
    port: config.port,
    secure: config.secure,
    auth:
      config.user && config.pass
        ? { user: config.user, pass: config.pass }
        : undefined,
  });
  await transporter.sendMail({
    from: config.from,
    to: email,
    subject: "MindQuest password reset",
    text: [
      "Reset your MindQuest password here:",
      resetUrl,
      "",
      "This link expires in 30 minutes. If you did not request it, ignore this email.",
      "",
      "MindQuest - psychological assessments for personal development. This is a transactional email about your account.",
    ].join("\n"),
  });
  return true;
}

export async function deliverPasswordResetLink(
  email: string,
  resetUrl: string
): Promise<"sent" | "logged"> {
  if (resetEmailConfig()) {
    try {
      await sendPasswordResetEmail(email, resetUrl);
      return "sent";
    } catch (err) {
      logEvent("reset-email-error", {
        message: err instanceof Error ? err.message : String(err),
      });
    }
  }
  logEvent("password-reset", { email, resetUrl });
  return "logged";
}
