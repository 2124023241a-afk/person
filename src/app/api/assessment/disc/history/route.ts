import { historyHandler } from "@/lib/assessment-route";
import { db } from "@/lib/db";

export const GET = historyHandler({
  repo: db.disc,
  fields: ["id", "dominant", "d", "i", "s", "c", "balance", "createdAt"],
  responseKey: "items",
  countKey: "total",
});
