import { getSession } from "@/lib/auth";
import { buildCoachWeeklyReport } from "@/lib/coach-weekly";
import { NextResponse } from "next/server";

export async function GET() {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const result = buildCoachWeeklyReport(session.id);
  return NextResponse.json(result);
}
