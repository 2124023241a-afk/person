import { latestHandler } from "@/lib/assessment-route";
import { db } from "@/lib/db";

export const GET = latestHandler({
  repo: db.interpersonal,
  fields: ["id", "empathyPerspectiveTaking", "empathyEmpathicConcern", "empathyPersonalDistress", "empathyFantasy", "empathyBalance", "conflictCompeting", "conflictCollaborating", "conflictCompromising", "conflictAvoiding", "conflictAccommodating", "dominantStyle", "secondaryStyle", "styleBalance", "createdAt"],
  quality: "full",
});
