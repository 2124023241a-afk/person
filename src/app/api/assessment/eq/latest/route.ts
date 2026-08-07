import { latestHandler } from "@/lib/assessment-route";
import { db } from "@/lib/db";

export const GET = latestHandler({
  repo: db.eq,
  fields: ["id", "selfAwareness", "emotionRegulation", "empathy", "communication", "conflictResolution", "collaboration", "createdAt"],
  quality: "full",
});
