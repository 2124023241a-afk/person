import { getSession } from "@/lib/auth";
import { db } from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET() {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const all = db.interpersonal.findAll(session.id);
  const assessments = all.slice(0, 100).map((a) => ({
    id: a.id,
    empathyBalance: a.empathyBalance,
    empathyPerspectiveTaking: a.empathyPerspectiveTaking,
    empathyPersonalDistress: a.empathyPersonalDistress,
    dominantStyle: a.dominantStyle,
    secondaryStyle: a.secondaryStyle,
    styleBalance: a.styleBalance,
    createdAt: a.createdAt,
  }));
  return NextResponse.json({ assessments, count: all.length, hasMore: all.length > 100 });
}
