import { latestHandler } from "@/lib/assessment-route";
import { db } from "@/lib/db";

export const GET = latestHandler({
  repo: db.mbti,
  fields: ["id", "type", "eScore", "iScore", "sScore", "nScore", "tScore", "fScore", "jScore", "pScore", "createdAt"],
  quality: "full",
});
