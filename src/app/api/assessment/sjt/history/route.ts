import { historyHandler } from "@/lib/assessment-route";
import { db } from "@/lib/db";

export const GET = historyHandler({
  repo: db.sjt,
  fields: ["id", "overallScore", "communicationScore", "conflictScore", "executionScore", "collaborationScore", "customerScore", "delegationScore", "createdAt"],
  limit: 100,
});
