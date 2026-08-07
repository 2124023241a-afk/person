import { historyHandler } from "@/lib/assessment-route";
import { db } from "@/lib/db";

export const GET = historyHandler({
  repo: db.brainDominance,
  fields: ["id", "leftScore", "rightScore", "type", "createdAt"],
});
