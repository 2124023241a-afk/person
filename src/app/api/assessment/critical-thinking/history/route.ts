import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { db, CriticalThinkingRecord } from "@/lib/db";

export async function GET() {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const all = db.criticalThinking.findAll(session.id);
  const items = all.map((r: CriticalThinkingRecord) => ({
    id: r.id,
    overallScore: r.overallScore,
    assumptions: r.assumptions,
    deductions: r.deductions,
    inferences: r.inferences,
    arguments: r.arguments,
    createdAt: r.createdAt,
  }));
  return NextResponse.json({ items, total: items.length });
}
