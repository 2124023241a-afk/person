import { getSession } from "@/lib/auth";
import { db } from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET() {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const bf = db.bigFive.findLatest(session.id);
  const mi = db.mi.findLatest(session.id);
  const cog = db.cognitive.findLatest(session.id);
  const values = db.values.findLatest(session.id);
  const eq = db.eq.findLatest(session.id);
  const capability = db.capability.findLatest(session.id);
  const user = db.users.findById(session.id);

  const bfData = bf ? {
    openness: bf.openness,
    conscientiousness: bf.conscientiousness,
    extraversion: bf.extraversion,
    agreeableness: bf.agreeableness,
    neuroticism: bf.neuroticism,
    completedAt: bf.createdAt,
  } : null;

  const miData = mi ? {
    linguistic: mi.linguistic,
    logicalMathematical: mi.logicalMathematical,
    spatial: mi.spatial,
    musical: mi.musical,
    bodilyKinesthetic: mi.bodilyKinesthetic,
    interpersonal: mi.interpersonal,
    intrapersonal: mi.intrapersonal,
    naturalistic: mi.naturalistic,
    completedAt: mi.createdAt,
  } : null;

  const valuesData = values ? {
    selfDirection: values.selfDirection,
    stimulation: values.stimulation,
    hedonism: values.hedonism,
    achievement: values.achievement,
    power: values.power,
    security: values.security,
    conformity: values.conformity,
    tradition: values.tradition,
    benevolence: values.benevolence,
    universalism: values.universalism,
    completedAt: values.createdAt,
  } : null;

  const eqData = eq ? {
    selfAwareness: eq.selfAwareness,
    emotionRegulation: eq.emotionRegulation,
    empathy: eq.empathy,
    communication: eq.communication,
    conflictResolution: eq.conflictResolution,
    collaboration: eq.collaboration,
    completedAt: eq.createdAt,
  } : null;

  const capabilityData = capability ? {
    strength: capability.strength,
    endurance: capability.endurance,
    flexibility: capability.flexibility,
    coordination: capability.coordination,
    vocabulary: capability.vocabulary,
    expression: capability.expression,
    comprehension: capability.comprehension,
    planning: capability.planning,
    focus: capability.focus,
    collaboration: capability.collaboration,
    adaptability: capability.adaptability,
    completedAt: capability.createdAt,
  } : null;

  return NextResponse.json({
    user: { id: session.id, name: session.name, email: session.email },
    plan: user?.plan ?? "free",
    bigFive: bfData,
    multipleIntelligence: miData,
    values: valuesData,
    eq: eqData,
    capability: capabilityData,
    assessmentsCompleted: (bf ? 1 : 0) + (mi ? 1 : 0) + (cog ? 1 : 0) + (values ? 1 : 0) + (eq ? 1 : 0) + (capability ? 1 : 0),
  });
}
