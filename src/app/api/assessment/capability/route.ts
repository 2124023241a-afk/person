import { likertSubmitHandler } from "@/lib/assessment-route";
import { db } from "@/lib/db";
import { capabilityDimensions, capabilityQuestions } from "@/lib/questions/capability";

export const POST = likertSubmitHandler({
  repo: db.capability,
  questions: capabilityQuestions,
  dimensions: capabilityDimensions,
  eventKey: "capability",
  extra: (body) => {
    const baseline = (body.body ?? {}) as Record<string, unknown>;
    return {
      heightCm: baseline.heightCm ?? null,
      weightKg: baseline.weightKg ?? null,
      age: baseline.age ?? null,
      sleepHours: baseline.sleepHours ?? null,
      exercisePerWeek: baseline.exercisePerWeek ?? null,
      stepsPerDay: baseline.stepsPerDay ?? null,
    };
  },
});
