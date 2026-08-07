import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { db } from "@/lib/db";
import { hashPassword, validatePassword, verifyPassword } from "@/lib/password";

export async function POST(req: Request) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const body = await req.json().catch(() => null);
  const currentPassword = typeof body?.currentPassword === "string" ? body.currentPassword : "";
  const newPassword = typeof body?.newPassword === "string" ? body.newPassword : "";
  const passwordError = validatePassword(newPassword);
  if (passwordError) return NextResponse.json({ error: passwordError }, { status: 400 });
  const user = db.users.findById(session.id);
  if (!user) return NextResponse.json({ error: "User not found" }, { status: 404 });
  const check = await verifyPassword(currentPassword, user.password);
  if (!check.ok) return NextResponse.json({ error: "Invalid current password" }, { status: 401 });
  db.users.updatePassword(user.id, await hashPassword(newPassword));
  db.users.bumpSessionVersion(user.id);
  return NextResponse.json({ success: true });
}
