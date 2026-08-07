import { historyHandler } from "@/lib/assessment-route";
import { db } from "@/lib/db";

export const GET = historyHandler({
  repo: db.resilience,
  fields: ["id", "growthMindset", "learningAgility", "resilience", "perseverance", "createdAt"],
  limit: 100,
});
