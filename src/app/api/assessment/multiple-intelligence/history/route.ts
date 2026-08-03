import { getSession } from "@/lib/auth";
import { db } from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET() {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const all = db.mi.findAll(session.id);
  const assessments = all.map((a) => ({
    id: a.id,
    linguistic: a.linguistic,
    logicalMathematical: a.logicalMathematical,
    spatial: a.spatial,
    musical: a.musical,
    bodilyKinesthetic: a.bodilyKinesthetic,
    interpersonal: a.interpersonal,
    intrapersonal: a.intrapersonal,
    naturalistic: a.naturalistic,
    createdAt: a.createdAt,
  }));
  return NextResponse.json({ assessments, count: assessments.length });
}
