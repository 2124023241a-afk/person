import { latestHandler } from "@/lib/assessment-route";
import { db } from "@/lib/db";

export const GET = latestHandler({
  repo: db.nBack,
  fields: ["id", "correct", "total", "accuracy", "hitRate", "falseAlarmRate", "dPrime", "avgResponseTime", "score", "createdAt"],
  quality: "full",
});
