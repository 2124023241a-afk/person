import { historyHandler } from "@/lib/assessment-route";
import { db } from "@/lib/db";

export const GET = historyHandler({
  repo: db.lifestyle,
  fields: ["id", "sleepScore", "activityScore", "recoveryScore", "loadScore", "energyIndex", "metMinutes", "sleepHours", "stepsPerDay", "workHours", "createdAt"],
  limit: 100,
});
