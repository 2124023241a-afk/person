import { historyHandler } from "@/lib/assessment-route";
import { db } from "@/lib/db";

export const GET = historyHandler({
  repo: db.bigFive,
  fields: ["id", "openness", "conscientiousness", "extraversion", "agreeableness", "neuroticism", "createdAt"],
  limit: 100,
});
