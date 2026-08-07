import { likertSubmitHandler } from "@/lib/assessment-route";
import { db } from "@/lib/db";
import { valueDimensions, valueQuestions } from "@/lib/questions/values";

export const POST = likertSubmitHandler({
  repo: db.values,
  questions: valueQuestions,
  dimensions: valueDimensions,
  eventKey: "values",
});
