import { NextResponse } from "next/server";
import { trackEvent } from "@/lib/analytics";
import { getSession } from "@/lib/auth";
import { db } from "@/lib/db";

export async function POST() {
  const session = await getSession();
  if (session) {
    db.users.bumpSessionVersion(session.id);
    trackEvent("logout", { userId: session.id });
  }
  const res = NextResponse.json({ success: true });
  res.cookies.set("auth-token", "", {
    httpOnly: true,
    path: "/",
    maxAge: 0,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
  });
  return res;
}
