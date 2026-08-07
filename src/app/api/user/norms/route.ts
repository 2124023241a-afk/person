import { getSession } from "@/lib/auth";
import { db } from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET() {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const user = db.users.findById(session.id);
  return NextResponse.json({ optedIn: Boolean(user?.normsOptIn) });
}

export async function POST(req: Request) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const body = await req.json().catch(() => null);
  const optedIn = body?.optedIn === true;
  db.users.setNormsOptIn(session.id, optedIn);
  return NextResponse.json({ optedIn, contributors: db.users.countNormsOptIn() });
}
