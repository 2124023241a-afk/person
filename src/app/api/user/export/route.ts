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
    },
    growth: {
      courseProgress: db.courseProgress.list(session.id),
      stories: db.growthStories.list().filter((s) => s.userId === session.id),
    },
    share: db.shareProfiles.findByUser(session.id),
  });
}
