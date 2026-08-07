import { latestHandler } from "@/lib/assessment-route";
import { db } from "@/lib/db";

export const GET = latestHandler({
  repo: db.learningStyle,
  fields: ["id", "visualScore", "auditoryScore", "kinestheticScore", "type", "createdAt"],
  recordQuality: "full",
});
