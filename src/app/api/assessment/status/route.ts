import { getSession } from "@/lib/auth";
import { db } from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET() {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  return NextResponse.json({
    bigFive: !!db.bigFive.findLatest(session.id),
    multipleIntelligence: !!db.mi.findLatest(session.id),
    cognitive: !!db.cognitive.findLatest(session.id),
    values: !!db.values.findLatest(session.id),
    eq: !!db.eq.findLatest(session.id),
    capability: !!db.capability.findLatest(session.id),
    mbti: !!db.mbti.findLatest(session.id),
    resilience: !!db.resilience.findLatest(session.id),
    lifestyle: !!db.lifestyle.findLatest(session.id),
    decision: !!db.decision.findLatest(session.id),
    sjt: !!db.sjt.findLatest(session.id),
    wellbeing: !!db.wellbeing.findLatest(session.id),
    interpersonal: !!db.interpersonal.findLatest(session.id),
    risk: !!db.risk.findLatest(session.id),
    cognitiveLab: !!db.cognitiveLab.findLatest(session.id),
    chronotype: !!db.chronotype.findLatest(session.id),
    brainDominance: !!db.brainDominance.findLatest(session.id),
    learningStyle: !!db.learningStyle.findLatest(session.id),
  });
}
