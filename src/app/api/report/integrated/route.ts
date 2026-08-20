import { getSession } from "@/lib/auth";
import { db, effectivePlan } from "@/lib/db";
import { buildIntegratedReport, IntegratedInput } from "@/lib/integrated";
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
  const unlocked =
    effectivePlan(user).plan === "pro" || Boolean(db.reportUnlocks.find(session.id, "integrated"));
  const resilience = db.resilience.findLatest(session.id);

  const input: IntegratedInput = {
    bigFive: bf
      ? {
          openness: bf.openness,
          conscientiousness: bf.conscientiousness,
          extraversion: bf.extraversion,
          agreeableness: bf.agreeableness,
          neuroticism: bf.neuroticism,
        }
      : null,
    multipleIntelligence: mi
      ? {
          linguistic: mi.linguistic,
          logicalMathematical: mi.logicalMathematical,
          spatial: mi.spatial,
          musical: mi.musical,
          bodilyKinesthetic: mi.bodilyKinesthetic,
          interpersonal: mi.interpersonal,
          intrapersonal: mi.intrapersonal,
          naturalistic: mi.naturalistic,
        }
      : null,
    cognitive: cog
      ? {
          overallScore: cog.overallScore,
          iqEstimate: cog.iqEstimate,
          logicScore: cog.logicScore,
          memorySpan: cog.memorySpan,
          memoryBackwardSpan: cog.memoryBackwardSpan || 0,
          speedScore: cog.speedScore,
          verbalScore: cog.verbalScore || 0,
          numericalScore: cog.numericalScore || 0,
        }
      : null,
    values: values
      ? {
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
        }
      : null,
    eq: eq
      ? {
          selfAwareness: eq.selfAwareness,
          emotionRegulation: eq.emotionRegulation,
          empathy: eq.empathy,
          communication: eq.communication,
          conflictResolution: eq.conflictResolution,
          collaboration: eq.collaboration,
        }
      : null,
    capability: capability
      ? {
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
        }
      : null,
  };

  return NextResponse.json({
    ...buildIntegratedReport(input),
    unlocked,
    reportKey: "integrated",
    resilience: resilience
      ? {
          done: true,
          growthMindset: resilience.growthMindset,
          learningAgility: resilience.learningAgility,
          resilience: resilience.resilience,
          perseverance: resilience.perseverance,
        }
      : null,
  });
}
