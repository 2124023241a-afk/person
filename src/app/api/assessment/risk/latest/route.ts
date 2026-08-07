import { latestHandler } from "@/lib/assessment-route";
import { db } from "@/lib/db";

export const GET = latestHandler({
  repo: db.risk,
  fields: ["id", "financialScore", "healthScore", "recreationalScore", "socialScore", "ethicalScore", "overallScore", "createdAt"],
  recordQuality: "full",
});
