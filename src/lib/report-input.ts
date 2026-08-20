import { db } from "./db.ts";
import type { IntegratedInput } from "./integrated";

// Builds the latest-result input shared by integrated, job-fit, and share reports.
export function buildIntegratedInput(userId: string): IntegratedInput {
  const bf = db.bigFive.findLatest(userId);
  const mi = db.mi.findLatest(userId);
  const cog = db.cognitive.findLatest(userId);
  const values = db.values.findLatest(userId);
  const eq = db.eq.findLatest(userId);
  const capability = db.capability.findLatest(userId);

  return {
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
}
