import { latestHandler } from "@/lib/assessment-route";
import { db } from "@/lib/db";

export const GET = latestHandler({
  repo: db.sjt,
  fields: ["id", "overallScore", "communicationScore", "conflictScore", "executionScore", "collaborationScore", "customerScore", "delegationScore", "createdAt"],
  recordQuality: "full",
});
