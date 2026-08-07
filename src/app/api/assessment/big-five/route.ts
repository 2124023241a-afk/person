import { likertSubmitHandler } from "@/lib/assessment-route";
import { db } from "@/lib/db";
import { bigFiveDimensions, bigFiveQuestions } from "@/lib/questions/big-five";

export const POST = likertSubmitHandler({
  repo: db.bigFive,
  questions: bigFiveQuestions,
  dimensions: bigFiveDimensions,
  excludeAttentionChecks: true,
  eventKey: "big-five",
});
