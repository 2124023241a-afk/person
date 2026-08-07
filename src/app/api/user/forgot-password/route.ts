import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { checkRateLimit, clientIp } from "@/lib/rate-limit";
import { deliverPasswordResetLink } from "@/lib/reset-email";

export async function POST(req: Request) {
  const ipLimit = checkRateLimit("forgot-ip:" + clientIp(req), 10, 15 * 60 * 1000);
  if (!ipLimit.allowed) {
    return NextResponse.json({ error: "Too many requests. Try again later." }, {
      status: 429,
      headers: { "Retry-After": String(ipLimit.retryAfter ?? 60) },
    });
  }

  const body = await req.json().catch(() => null);
  const email = typeof body?.email === "string" ? body.email.trim().toLowerCase() : "";
  if (!email) return NextResponse.json({ error: "Email is required" }, { status: 400 });

  const emailLimit = checkRateLimit("forgot-email:" + email, 5, 15 * 60 * 1000);
  if (!emailLimit.allowed) {
    return NextResponse.json({ error: "Too many requests for this account. Try again later." }, {
      status: 429,
      headers: { "Retry-After": String(emailLimit.retryAfter ?? 60) },
    });
  }

  const user = db.users.findByEmail(email);
  if (!user) return NextResponse.json({ ok: true, devResetUrl: null });

  const { token } = db.passwordReset.create(user.id);
  const origin = new URL(req.url).origin;
  const resetUrl = `${origin}/reset-password?token=${token}`;
  const devResetUrl = process.env.NODE_ENV === "production" ? null : resetUrl;
  const delivered = process.env.NODE_ENV === "production" ? await deliverPasswordResetLink(email, resetUrl) : null;
  return NextResponse.json({ ok: true, devResetUrl, delivered });
}
