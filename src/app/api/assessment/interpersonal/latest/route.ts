import { getSession } from "@/lib/auth";
import { db, InterpersonalRecord } from "@/lib/db";
import { NextResponse } from "next/server";

const shape = (r: InterpersonalRecord) => ({
  id: r.id,
  empathyPerspectiveTaking: r.empathyPerspectiveTaking,
  empathyEmpathicConcern: r.empathyEmpathicConcern,
  empathyPersonalDistress: r.empathyPersonalDistress,
  empathyFantasy: r.empathyFantasy,
  empathyBalance: r.empathyBalance,
  conflictCompeting: r.conflictCompeting,
  conflictCollaborating: r.conflictCollaborating,
  conflictCompromising: r.conflictCompromising,
  conflictAvoiding: r.conflictAvoiding,
  conflictAccommodating: r.conflictAccommodating,
  dominantStyle: r.dominantStyle,
  secondaryStyle: r.secondaryStyle,
  styleBalance: r.styleBalance,
  createdAt: r.createdAt,
});

export async function GET() {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const a = db.interpersonal.findLatest(session.id);
  if (!a) return NextResponse.json({ error: "No assessment" }, { status: 404 });
  const all = db.interpersonal.findAll(session.id);
  const prev = all.length > 1 ? all[1] : null;
  return NextResponse.json({ current: shape(a), previous: prev ? shape(prev) : null, quality: a.quality || null, totalAssessments: all.length });
}
