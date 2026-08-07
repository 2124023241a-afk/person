import { historyHandler } from "@/lib/assessment-route";
import { db } from "@/lib/db";

export const GET = historyHandler({
  repo: db.values,
  fields: ["id", "selfDirection", "stimulation", "hedonism", "achievement", "power", "security", "conformity", "tradition", "benevolence", "universalism", "createdAt"],
  limit: 100,
});
