import { latestHandler } from "@/lib/assessment-route";
import { db } from "@/lib/db";

export const GET = latestHandler({
  repo: db.characterStrengths,
  fields: [
    "id", "creativity", "curiosity", "judgment", "loveOfLearning", "perspective",
    "bravery", "perseverance", "honesty", "zest", "love",
    "kindness", "socialIntelligence", "teamwork", "fairness", "leadership",
    "forgiveness", "humility", "prudence", "selfRegulation", "appreciationOfBeauty",
    "gratitude", "hope", "humor", "spirituality", "createdAt",
  ],
  quality: "full",
});
