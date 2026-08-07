import { latestHandler } from "@/lib/assessment-route";
import { db } from "@/lib/db";

export const GET = latestHandler({
  repo: db.jungianCognitive,
  fields: ["id", "ni", "ne", "si", "se", "ti", "te", "fi", "fe", "dominant", "secondary", "blindSpot", "functionOrder", "introvertedScore", "extravertedScore", "perceivingScore", "judgingScore", "createdAt"],
  quality: "full",
});
