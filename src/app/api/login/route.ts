import { NextResponse } from "next/server";
import { trackEvent } from "@/lib/analytics";
import { createToken } from "@/lib/auth";
import { db } from "@/lib/db";
import { hashPassword, verifyPassword } from "@/lib/password";
import { checkRateLimit, clientIp } from "@/lib/rate-limit";

export async function POST(req: Request) {
  const ipLimit = checkRateLimit("login-ip:" + clientIp(req), 20);
  if (!ipLimit.allowed) {
    return NextResponse.json({ error: "Too many attempts. Try again later." }, {
      status: 429,
      headers: { "Retry-After": String(ipLimit.retryAfter ?? 60) },
    });
  }

  const { email, password } = await req.json();
  if (!email || !password) return NextResponse.json({ error: "Email and password required" }, { status: 400 });

  const emailLimit = checkRateLimit("login-email:" + String(email).toLowerCase(), 5);
  if (!emailLimit.allowed) {
    return NextResponse.json({ error: "Too many attempts for this account. Try again later." }, {
      status: 429,
      headers: { "Retry-After": String(emailLimit.retryAfter ?? 60) },
    });
  }

  const user = db.users.findByEmail(email);
  if (!user) return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
  const result = await verifyPassword(password, user.password);
  if (!result.ok) return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
  if (result.needsRehash) db.users.updatePassword(user.id, await hashPassword(password));

  trackEvent("login", { userId: user.id });
  const token = await createToken({ id: user.id, name: user.name, email: user.email }, user.sessionVersion);
  const res = NextResponse.json({ success: true });
  res.cookies.set("auth-token", token, {
    httpOnly: true,
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
  });
  return res;
}
