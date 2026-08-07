import { getSession } from "@/lib/auth";
import { db } from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET() {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const user = db.users.findById(session.id);

  return NextResponse.json({
    exportedAt: new Date().toISOString(),
    user: { id: session.id, name: session.name, email: session.email },
    plan: user?.plan ?? "free",
    assessments: {
      bigFive: db.bigFive.findAll(session.id),
      multipleIntelligence: db.mi.findAll(session.id),
      cognitive: db.cognitive.findAll(session.id),
      values: db.values.findAll(session.id),
      eq: db.eq.findAll(session.id),
      capability: db.capability.findAll(session.id),
      mbti: db.mbti.findAll(session.id),
      resilience: db.resilience.findAll(session.id),
      lifestyle: db.lifestyle.findAll(session.id),
      financial: db.financial.findAll(session.id),
      decision: db.decision.findAll(session.id),
      sjt: db.sjt.findAll(session.id),
      wellbeing: db.wellbeing.findAll(session.id),
      interpersonal: db.interpersonal.findAll(session.id),
      risk: db.risk.findAll(session.id),
      cognitiveLab: db.cognitiveLab.findAll(session.id),
      chronotype: db.chronotype.findAll(session.id),
      brainDominance: db.brainDominance.findAll(session.id),
      learningStyle: db.learningStyle.findAll(session.id),
    },
    growth: {
      courseProgress: db.courseProgress.list(session.id),
      courseLessonProgress: db.courseLessonProgress.listAll(session.id),
      planActionProgress: db.planActions.list(session.id),
      stories: db.growthStories.listByUser(session.id),
      goals: db.growthGoals.list(session.id),
      activity: db.growthActivities.list(session.id),
      reviews: db.growthReviews.list(session.id),
      coachMessages: db.coachMessages.list(session.id, 500),
    },
    share: db.shareProfiles.findByUser(session.id),
  });
}
