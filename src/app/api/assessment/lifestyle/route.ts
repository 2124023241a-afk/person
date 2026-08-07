import { getSession } from "@/lib/auth";
import { db } from "@/lib/db";
import { computeLifestyleScores, normalizeLifestyleInputs } from "@/lib/lifestyle-score";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await req.json().catch(() => null);
  if (!body || typeof body !== "object") {
    return NextResponse.json({ error: "Invalid data" }, { status: 400 });
  }

  const inputs = normalizeLifestyleInputs(body as Record<string, unknown>);
  const scores = computeLifestyleScores(inputs);
  const saved = db.lifestyle.save({ ...inputs, ...scores, userId: session.id, completed: true });
  return NextResponse.json({ id: saved.id, energyIndex: saved.energyIndex });
}
