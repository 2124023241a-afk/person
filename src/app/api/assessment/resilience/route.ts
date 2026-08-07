import { likertSubmitHandler } from "@/lib/assessment-route";
import { db } from "@/lib/db";
import { resilienceDimensions, resilienceQuestions } from "@/lib/questions/resilience";

export const POST = likertSubmitHandler({
  repo: db.resilience,
  questions: resilienceQuestions,
  dimensions: resilienceDimensions,
  excludeAttentionChecks: true,
  eventKey: "resilience",
});
