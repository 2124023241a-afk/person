import { historyHandler } from "@/lib/assessment-route";
import { db } from "@/lib/db";

export const GET = historyHandler({
  repo: db.jungianCognitive,
  fields: ["id", "ni", "ne", "si", "se", "ti", "te", "fi", "fe", "dominant", "secondary", "functionOrder", "createdAt"],
  limit: 100,
});
