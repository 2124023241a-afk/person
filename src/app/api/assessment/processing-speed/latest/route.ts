import { latestHandler } from "@/lib/assessment-route";
import { db } from "@/lib/db";

export const GET = latestHandler({
  repo: db.processingSpeed,
  fields: ["id", "correct", "total", "accuracy", "avgResponseTime", "rtSd", "speedScore", "consistencyScore", "score", "createdAt"],
  quality: "full",
});
