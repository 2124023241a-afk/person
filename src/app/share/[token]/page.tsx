import { db } from "@/lib/db";
import { computeJobFit } from "@/lib/job-fit";
import { buildIntegratedInput } from "@/lib/report-input";
import { buildAbilityProfileForUser } from "@/lib/ability-profile";
import { isShareExpired } from "@/lib/share";
import { computeStreak } from "@/lib/growth";
import ShareProfileView from "./share-view";

function InvalidShare() {
  return (
    <div className="min-h-screen bg-navy-950 flex items-center justify-center text-white px-6">
      <div className="text-center">
        <h1 className="text-xl font-semibold mb-2">Link unavailable / 链接不可用</h1>
        <p className="text-sm text-slate-400">This share link does not exist or has expired. 此分享链接不存在或已过期。</p>
      </div>
    </div>
  );
}

export default async function SharePage({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  const share = db.shareProfiles.findByToken(token);
  const valid = share && !isShareExpired(share);
  if (!valid || !share) return <InvalidShare />;
  const user = db.users.findById(share.userId);
  if (!user) return <InvalidShare />;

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
  return <ShareProfileView name={user.name} sharedAt={share.createdAt} report={report} ability={ability} portfolio={portfolio} evidenceChain={evidenceChain} />;
}
