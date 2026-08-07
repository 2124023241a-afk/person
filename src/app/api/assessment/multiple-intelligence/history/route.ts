import { historyHandler } from "@/lib/assessment-route";
import { db } from "@/lib/db";

export const GET = historyHandler({
  repo: db.mi,
  fields: ["id", "linguistic", "logicalMathematical", "spatial", "musical", "bodilyKinesthetic", "interpersonal", "intrapersonal", "naturalistic", "createdAt"],
  limit: 100,
});
