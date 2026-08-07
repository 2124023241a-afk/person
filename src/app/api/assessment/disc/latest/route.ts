import { latestHandler } from "@/lib/assessment-route";
import { db } from "@/lib/db";

export const GET = latestHandler({
  repo: db.disc,
  fields: ["id", "d", "i", "s", "c", "dominant", "secondary", "balance", "createdAt"],
  recordQuality: "warnings",
});
