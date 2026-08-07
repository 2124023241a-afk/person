import { latestHandler } from "@/lib/assessment-route";
import { db } from "@/lib/db";

export const GET = latestHandler({
  repo: db.resilience,
  fields: ["id", "growthMindset", "learningAgility", "resilience", "perseverance", "createdAt"],
  quality: "full",
  emptyOnMissing: true,
});
