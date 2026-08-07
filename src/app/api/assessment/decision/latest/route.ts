import { latestHandler } from "@/lib/assessment-route";
import { db } from "@/lib/db";

export const GET = latestHandler({
  repo: db.decision,
  fields: ["id", "correct", "total", "accuracy", "avgConfidence", "calibrationScore", "overconfidence", "patientChoices", "totalChoices", "timePreferenceScore", "decisionIndex", "createdAt"],
});
