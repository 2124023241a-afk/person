import { historyHandler } from "@/lib/assessment-route";
import { db } from "@/lib/db";

export const GET = historyHandler({
  repo: db.cognitiveLab,
  fields: ["id", "overallScore", "stroopScore", "sartScore", "reasoningScore", "createdAt"],
  limit: 100,
});
