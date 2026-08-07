import { latestHandler } from "@/lib/assessment-route";
import { db } from "@/lib/db";

export const GET = latestHandler({
  repo: db.brainDominance,
  fields: ["id", "leftScore", "rightScore", "type", "createdAt"],
  recordQuality: "full",
});
