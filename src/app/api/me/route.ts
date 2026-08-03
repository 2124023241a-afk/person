import { getSession } from "@/lib/auth";
import { db } from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET() {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const user = db.users.findById(session.id);
  return NextResponse.json({
    id: session.id,
    name: session.name,
    email: session.email,
    plan: user?.plan ?? "free",
  });
}
