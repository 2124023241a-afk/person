import { latestHandler } from "@/lib/assessment-route";
import { db } from "@/lib/db";

export const GET = latestHandler({
  repo: db.chronotype,
  fields: ["id", "score", "type", "createdAt"],
  recordQuality: "full",
});
