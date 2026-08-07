import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { computeJobFit, RoleFit } from "@/lib/job-fit";
import { JOB_ROLE_JA } from "@/lib/job-fit-ja";
import { buildIntegratedInput } from "@/lib/report-input";
import { buildAbilityProfileForUser } from "@/lib/ability-profile";
import { isShareExpired } from "@/lib/share";
import { computeStreak } from "@/lib/growth";

function publicRoleFit(r: RoleFit) {
  const ja = JOB_ROLE_JA[r.role.key];
  return {
    role: {
      key: r.role.key,
      nameEn: r.role.nameEn,
      nameZh: r.role.nameZh,
      nameJa: ja?.nameJa || r.role.nameEn,
      taglineEn: r.role.taglineEn,
      taglineZh: r.role.taglineZh,
      taglineJa: ja?.taglineJa || r.role.taglineEn,
      summaryEn: r.role.summaryEn,
      summaryZh: r.role.summaryZh,
      summaryJa: ja?.summaryJa || r.role.summaryEn,
      directionsEn: r.role.directionsEn,
      directionsZh: r.role.directionsZh,
      directionsJa: ja?.directionsJa || r.role.directionsEn,
    },
    fitScore: r.fitScore,
    coverage: r.coverage,
    strengths: r.strengths,
    gaps: r.gaps,
  };
}

export async function GET(_req: Request, { params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  const share = db.shareProfiles.findByToken(token);
  const valid = share && !isShareExpired(share);
  if (!valid) return NextResponse.json({ error: "Not found" }, { status: 404 });
  const user = db.users.findById(share.userId);
  if (!user) return NextResponse.json({ error: "Not found" }, { status: 404 });

  const report = computeJobFit(buildIntegratedInput(user.id));
  const ability = buildAbilityProfileForUser(user.id);
  const portfolio = db.portfolio.list(user.id).map((item) => ({
    id: item.id,
    title: item.title,
    description: item.description,
    evidenceType: item.evidenceType,
    evidenceUrl: item.evidenceUrl,
    roleKey: item.roleKey,
    abilityTags: item.abilityTags,
    monthsActive: item.monthsActive,
    outcome: item.outcome,
    sourceNote: item.sourceNote,
    updatedAt: item.updatedAt,
  }));
  const courseProgress = db.courseProgress.list(user.id);
  const lessons = db.courseLessonProgress.listAll(user.id);
  const reviews = db.growthReviews.list(user.id);
  const activityDays = db.growthActivities.days(user.id);
  const evidenceChain = {
    objectiveTasks: [
      db.nBack.findLatest(user.id),
      db.processingSpeed.findLatest(user.id),
      db.taskSwitching.findLatest(user.id),
      db.cognitiveLab.findLatest(user.id),
      db.criticalThinking.findLatest(user.id),
      db.decision.findLatest(user.id),
    ].filter(Boolean).length,
    portfolioItems: portfolio.length,
    coursesDone: courseProgress.filter((p) => p.status === "done").length,
    lessonsDone: lessons.filter((l) => l.completed).length,
    reviews: reviews.length,
    streak: computeStreak(activityDays),
  };
  return NextResponse.json({
    profile: { name: user.name, sharedAt: share.createdAt },
    report: {
      completion: report.completion,
      readiness: report.readiness,
      topRole: report.topRole ? publicRoleFit(report.topRole) : null,
      roles: report.roles.slice(0, 6).map(publicRoleFit),
      enterpriseSummaryEn: report.enterpriseSummaryEn,
      enterpriseSummaryZh: report.enterpriseSummaryZh,
      enterpriseSummaryJa: report.enterpriseSummaryJa,
      directionsEn: report.directionsEn,
      directionsZh: report.directionsZh,
      directionsJa: report.directionsJa,
    },
    ability: {
      metrics: ability.enterprise,
      credibilityIndex: ability.credibilityIndex,
    },
    portfolio,
    evidenceChain,
  });
}
