import { historyHandler } from "@/lib/assessment-route";
import { db } from "@/lib/db";

export const GET = historyHandler({
  repo: db.taskSwitching,
  fields: ["id", "correct", "total", "accuracy", "avgResponseTime", "switchTrials", "repeatTrials", "switchAccuracy", "repeatAccuracy", "switchCost", "speedScore", "efficiencyScore", "score", "createdAt"],
  limit: 100,
});
