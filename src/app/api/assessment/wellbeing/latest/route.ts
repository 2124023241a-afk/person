import { latestHandler } from "@/lib/assessment-route";
import { db } from "@/lib/db";

export const GET = latestHandler({
  repo: db.wellbeing,
  fields: ["id", "stressRaw", "stressScore", "satisfactionRaw", "satisfactionScore", "meaningRaw", "meaningScore", "positiveAffect", "negativeAffect", "emotionalBalance", "wellbeingIndex", "createdAt"],
  quality: "full",
});
