import { historyHandler } from "@/lib/assessment-route";
import { db } from "@/lib/db";

export const GET = historyHandler({
  repo: db.eq,
  fields: ["id", "selfAwareness", "emotionRegulation", "empathy", "communication", "conflictResolution", "collaboration", "createdAt"],
  limit: 100,
});
