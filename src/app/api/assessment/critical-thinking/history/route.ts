import { historyHandler } from "@/lib/assessment-route";
import { db } from "@/lib/db";

export const GET = historyHandler({
  repo: db.criticalThinking,
  fields: ["id", "overallScore", "assumptions", "deductions", "inferences", "arguments", "createdAt"],
  responseKey: "items",
  countKey: "total",
});
