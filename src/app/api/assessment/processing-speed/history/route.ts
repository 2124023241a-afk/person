import { historyHandler } from "@/lib/assessment-route";
import { db } from "@/lib/db";

export const GET = historyHandler({
  repo: db.processingSpeed,
  fields: ["id", "correct", "total", "accuracy", "avgResponseTime", "rtSd", "speedScore", "consistencyScore", "score", "createdAt"],
  limit: 100,
});
