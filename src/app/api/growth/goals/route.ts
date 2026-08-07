import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { db } from "@/lib/db";
import { GOAL_TITLE_MAX, isValidTargetDate, normalizeGoalTitle } from "@/lib/growth";

const STATUSES = ["active", "done"] as const;

export async function GET() {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  return NextResponse.json({ goals: db.growthGoals.list(session.id), streak: db.growthActivities.streak(session.id) });
}

export async function POST(req: Request) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const body = await req.json().catch(() => null);
  const title = normalizeGoalTitle(typeof body?.title === "string" ? body.title : "");
  if (!title) return NextResponse.json({ error: "Title is required" }, { status: 400 });
  if (title.length > GOAL_TITLE_MAX) return NextResponse.json({ error: "Title too long" }, { status: 400 });

  let targetDate: string | null = null;
  if (body?.targetDate) {
    if (typeof body.targetDate !== "string" || !isValidTargetDate(body.targetDate)) {
      return NextResponse.json({ error: "Invalid target date" }, { status: 400 });
    }
    targetDate = body.targetDate;
  }

  const goal = db.growthGoals.create(session.id, title, targetDate);
  return NextResponse.json({ goal, streak: db.growthActivities.streak(session.id) });
}

export async function PATCH(req: Request) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const body = await req.json().catch(() => null);
  const id = typeof body?.id === "string" ? body.id : "";
  const status = STATUSES.includes(body?.status) ? body.status : "";
  if (!id || !status) return NextResponse.json({ error: "Invalid data" }, { status: 400 });
  const goal = db.growthGoals.setStatus(session.id, id, status);
  if (!goal) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json({ goal, streak: db.growthActivities.streak(session.id) });
}

export async function DELETE(req: Request) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const body = await req.json().catch(() => null);
  const id = typeof body?.id === "string" ? body.id : "";
  if (!id) return NextResponse.json({ error: "Invalid data" }, { status: 400 });
  const removed = db.growthGoals.remove(session.id, id);
  if (!removed) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json({ ok: true, streak: db.growthActivities.streak(session.id) });
}
