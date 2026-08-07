import { historyHandler } from "@/lib/assessment-route";
import { db } from "@/lib/db";

export const GET = historyHandler({
  repo: db.nBack,
  fields: ["id", "correct", "total", "accuracy", "hitRate", "falseAlarmRate", "dPrime", "avgResponseTime", "score", "createdAt"],
  limit: 100,
});
