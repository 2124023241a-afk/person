import { historyHandler } from "@/lib/assessment-route";
import { db } from "@/lib/db";

export const GET = historyHandler({
  repo: db.decision,
  fields: ["id", "accuracy", "calibrationScore", "overconfidence", "timePreferenceScore", "decisionIndex", "createdAt"],
  limit: 100,
});
