import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { hashPassword, validatePassword } from "@/lib/password";

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const token = typeof body?.token === "string" ? body.token : "";
  const password = typeof body?.newPassword === "string" ? body.newPassword : "";
  const passwordError = validatePassword(password);
  if (!token || passwordError) {
    return NextResponse.json({ error: passwordError || "Invalid token" }, { status: 400 });
  }

  const record = db.passwordReset.findValid(token);
  if (!record) return NextResponse.json({ error: "Reset link is invalid or expired" }, { status: 400 });

  db.users.updatePassword(record.userId, await hashPassword(password));
  db.users.bumpSessionVersion(record.userId);
  db.passwordReset.markUsed(record.id);
  return NextResponse.json({ ok: true });
}
