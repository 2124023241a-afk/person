import { historyHandler } from "@/lib/assessment-route";
import { db } from "@/lib/db";

export const GET = historyHandler({
  repo: db.risk,
  fields: ["id", "overallScore", "financialScore", "healthScore", "recreationalScore", "socialScore", "ethicalScore", "createdAt"],
  limit: 100,
});
