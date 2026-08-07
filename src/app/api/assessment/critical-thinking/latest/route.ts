import { latestHandler } from "@/lib/assessment-route";
import { db } from "@/lib/db";

export const GET = latestHandler({
  repo: db.criticalThinking,
  fields: ["id", "correct", "total", "overallScore", "assumptions", "deductions", "inferences", "arguments", "createdAt"],
  recordQuality: "warnings",
});
