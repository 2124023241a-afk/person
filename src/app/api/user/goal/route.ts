import { getSession } from "@/lib/auth";
import { db } from "@/lib/db";
import { CAREER_ROLES } from "@/lib/job-fit";
import { NextResponse } from "next/server";

export async function GET() {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const user = db.users.findById(session.id);
  return NextResponse.json({ goalRoleKey: user?.goalRoleKey ?? null });
}

export async function PATCH(req: Request) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const body = await req.json().catch(() => null);
  const roleKey = body?.goalRoleKey == null ? null : String(body.goalRoleKey);
  if (roleKey !== null && !CAREER_ROLES.some((role) => role.key === roleKey)) {
    return NextResponse.json({ error: "Unknown role" }, { status: 400 });
  }
  db.users.setGoal(session.id, roleKey);
  return NextResponse.json({ goalRoleKey: roleKey });
}
