import { latestHandler } from "@/lib/assessment-route";
import { db } from "@/lib/db";

export const GET = latestHandler({
  repo: db.cognitiveLab,
  fields: ["id", "stroopAccuracy", "stroopScore", "sartCommission", "sartOmission", "sartScore", "reasoningAccuracy", "reasoningScore", "overallScore", "createdAt"],
});
