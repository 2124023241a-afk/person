import { historyHandler } from "@/lib/assessment-route";
import { db } from "@/lib/db";

export const GET = historyHandler({
  repo: db.learningStyle,
  fields: ["id", "visualScore", "auditoryScore", "kinestheticScore", "type", "createdAt"],
});
