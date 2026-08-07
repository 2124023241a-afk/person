import { likertSubmitHandler } from "@/lib/assessment-route";
import { db } from "@/lib/db";
import { eqDimensions, eqQuestions } from "@/lib/questions/eq";

export const POST = likertSubmitHandler({
  repo: db.eq,
  questions: eqQuestions,
  dimensions: eqDimensions,
  eventKey: "eq",
});
