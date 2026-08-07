import { latestHandler } from "@/lib/assessment-route";
import { db } from "@/lib/db";

export const GET = latestHandler({
  repo: db.taskSwitching,
  fields: ["id", "correct", "total", "accuracy", "avgResponseTime", "switchTrials", "repeatTrials", "switchAccuracy", "repeatAccuracy", "switchCost", "speedScore", "efficiencyScore", "score", "createdAt"],
  quality: "full",
});
