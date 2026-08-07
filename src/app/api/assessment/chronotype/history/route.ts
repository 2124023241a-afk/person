import { historyHandler } from "@/lib/assessment-route";
import { db } from "@/lib/db";

export const GET = historyHandler({
  repo: db.chronotype,
  fields: ["id", "score", "type", "createdAt"],
});
