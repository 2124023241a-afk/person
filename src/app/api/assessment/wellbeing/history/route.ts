import { historyHandler } from "@/lib/assessment-route";
import { db } from "@/lib/db";

export const GET = historyHandler({
  repo: db.wellbeing,
  fields: ["id", "stressScore", "satisfactionScore", "meaningScore", "emotionalBalance", "wellbeingIndex", "stressRaw", "satisfactionRaw", "createdAt"],
  limit: 100,
});
