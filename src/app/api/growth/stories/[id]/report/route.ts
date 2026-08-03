import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { db } from "@/lib/db";

export async function POST(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { id } = await params;
  const result = db.growthStories.report(id, session.id);
  if (!result) return NextResponse.json({ error: "Not found" }, { status: 404 });
  if (result.alreadyReported) return NextResponse.json({ error: "Already reported" }, { status: 409 });
  return NextResponse.json({ hidden: result.hidden, reported: result.reported });
}
