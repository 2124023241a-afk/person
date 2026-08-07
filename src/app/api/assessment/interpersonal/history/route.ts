import { historyHandler } from "@/lib/assessment-route";
import { db } from "@/lib/db";

export const GET = historyHandler({
  repo: db.interpersonal,
  fields: ["id", "empathyBalance", "empathyPerspectiveTaking", "empathyPersonalDistress", "dominantStyle", "secondaryStyle", "styleBalance", "createdAt"],
  limit: 100,
});
