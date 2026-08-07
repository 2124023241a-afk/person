import { likertSubmitHandler } from "@/lib/assessment-route";
import { db } from "@/lib/db";
import { miDimensions, miQuestions } from "@/lib/questions/multiple-intelligence";

export const POST = likertSubmitHandler({
  repo: db.mi,
  questions: miQuestions,
  dimensions: miDimensions,
  eventKey: "multiple-intelligence",
});
