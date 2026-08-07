import { likertSubmitHandler } from "@/lib/assessment-route";
import { db } from "@/lib/db";
import { characterStrengthsDimensions, characterStrengthsQuestions } from "@/lib/questions/character-strengths";

export const POST = likertSubmitHandler({
  repo: db.characterStrengths,
  questions: characterStrengthsQuestions,
  dimensions: characterStrengthsDimensions,
  excludeAttentionChecks: true,
  eventKey: "character-strengths",
});
