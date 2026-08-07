import { NextResponse } from "next/server";
import { trackEvent } from "@/lib/analytics";
import { createToken } from "@/lib/auth";
import { db } from "@/lib/db";
import { hashPassword, validatePassword } from "@/lib/password";
import { checkRateLimit, clientIp } from "@/lib/rate-limit";

export async function POST(req: Request) {
  const ipLimit = checkRateLimit("register-ip:" + clientIp(req), 10);
  if (!ipLimit.allowed) {
    return NextResponse.json({ error: "Too many accounts from this address. Try again later." }, {
      status: 429,
      headers: { "Retry-After": String(ipLimit.retryAfter ?? 60) },
    });
  }

  try {
    const { name, email, password, ref } = await req.json();
    if (!name || !email || !password) return NextResponse.json({ error: "All fields required" }, { status: 400 });
    const passwordError = validatePassword(password);
    if (passwordError) return NextResponse.json({ error: passwordError }, { status: 400 });
    if (db.users.findByEmail(email)) return NextResponse.json({ error: "Email already registered" }, { status: 400 });
    const referrer = typeof ref === "string" && ref.trim() ? db.users.findByReferralCode(ref.trim()) : null;
    const user = db.users.create({ name, email, password: await hashPassword(password), referredBy: referrer?.id });
    if (referrer && referrer.plan !== "pro") {
      db.users.startTrial(user.id, 7);
      db.users.startTrial(referrer.id, 7);
    }
    trackEvent("register", { userId: user.id, meta: { referral: Boolean(referrer) } });
    if (referrer) trackEvent("referral_signup", { userId: user.id, meta: { referrerId: referrer.id } });
    const token = await createToken({ id: user.id, name: user.name, email: user.email }, user.sessionVersion);
    const res = NextResponse.json({ success: true }, { status: 201 });
    res.cookies.set("auth-token", token, {
      httpOnly: true,
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
    });
    return res;
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
