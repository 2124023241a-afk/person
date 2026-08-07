import { latestHandler } from "@/lib/assessment-route";
import { db } from "@/lib/db";

export const GET = latestHandler({
  repo: db.values,
  fields: ["id", "selfDirection", "stimulation", "hedonism", "achievement", "power", "security", "conformity", "tradition", "benevolence", "universalism", "createdAt"],
  quality: "full",
});
