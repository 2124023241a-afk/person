import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { db } from "@/lib/db";

const STATUSES = ["saved", "in-progress", "done"] as const;

export async function GET() {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  return NextResponse.json({ progress: db.courseProgress.list(session.id) });
}

export async function POST(req: Request) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const body = await req.json().catch(() => null);
  const courseId = typeof body?.courseId === "string" ? body.courseId : "";
  const status = STATUSES.includes(body?.status) ? body.status : "";
  if (!courseId || !status) return NextResponse.json({ error: "Invalid data" }, { status: 400 });
  db.courseProgress.upsert(session.id, courseId, status);
  return NextResponse.json({ progress: db.courseProgress.list(session.id) });
}
