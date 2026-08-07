import { asZeroFallback, latestHandler } from "@/lib/assessment-route";
import { db } from "@/lib/db";

export const GET = latestHandler({
  repo: db.capability,
  fields: [
    "id",
    { key: "heightCm", normalize: asZeroFallback },
    { key: "weightKg", normalize: asZeroFallback },
    { key: "age", normalize: asZeroFallback },
    { key: "sleepHours", normalize: asZeroFallback },
    { key: "exercisePerWeek", normalize: asZeroFallback },
    { key: "stepsPerDay", normalize: asZeroFallback },
    "strength", "endurance", "flexibility", "coordination",
    "vocabulary", "expression", "comprehension",
    "planning", "focus", "collaboration", "adaptability",
    "createdAt",
  ],
  quality: "full",
});
