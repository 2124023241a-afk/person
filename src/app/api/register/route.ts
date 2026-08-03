import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { hashPassword } from "@/lib/password";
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
    const { name, email, password } = await req.json();
    if (!name || !email || !password) return NextResponse.json({ error: "All fields required" }, { status: 400 });
    if (password.length < 6) return NextResponse.json({ error: "Password too short" }, { status: 400 });
    if (db.users.findByEmail(email)) return NextResponse.json({ error: "Email already registered" }, { status: 400 });
    db.users.create({ name, email, password: await hashPassword(password) });
    return NextResponse.json({ success: true }, { status: 201 });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
