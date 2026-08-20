import Link from "next/link";
import ProactiveCoachPanel from "@/components/proactive-coach-panel";
import CoachCheckinCard from "@/components/dashboard/coach-checkin-card";
import { useI18n, useLang } from "@/lib/i18n";
import { dashboardEn, dashboardJa, dashboardZh } from "@/lib/dashboard-strings";
import { COURSE_TITLE_JA } from "@/lib/courses-ja";
import type { OverviewData } from "@/lib/dashboard-types";
import { FUN_FACTS } from "@/lib/badges";
import {
  ArrowRight,
  Brain,
  CheckCircle2,
  Compass,
  Crown,
  Gauge,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Target,
  TrendingUp,
  Zap,
} from "lucide-react";

const introHref: Record<string, string> = {
  bigFive: "/assessment/big-five",
  multipleIntelligence: "/assessment/multiple-intelligence",
  values: "/assessment/values",
  eq: "/assessment/eq",
  capability: "/assessment/capability",
  cognitive: "/assessment/cognitive",
};

export default function DashboardToday({ data, now }: { data: OverviewData; now: number }) {
  const t = useI18n(dashboardZh, dashboardEn, dashboardJa);
  const { lang } = useLang();
  const zhMode = t === dashboardZh;
  const doneCount = data.assessments.filter((a) => a.done).length;
  const ringPct = (doneCount / 6) * 100;
  const ringGradient = ringPct > 0
    ? `conic-gradient(from 220deg, #14b8a6 0%, #34d399 ${ringPct}%, rgba(255,255,255,0.08) ${ringPct}%)`
    : `conic-gradient(from 220deg, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0.08) 100%)`;
  const nextMissing = data.assessments.find((a) => !a.done);
  let action: { text: string; href: string; cta: string };
  if (nextMissing) {
    action = {
      text: t.nextMissing.replace("{label}", zhMode ? nextMissing.labelZh : lang === "ja" ? (nextMissing.labelJa || nextMissing.labelEn) : nextMissing.labelEn),
      href: `${introHref[nextMissing.key] || "/assessment"}/take`,
      cta: t.start,
    };
  } else if (!data.resilience.done) {
    action = { text: t.nextResilience, href: "/assessment/resilience", cta: t.start };
  } else if (!data.lifestyle.done) {
    action = { text: t.nextLifestyle, href: "/assessment/lifestyle", cta: t.start };
  } else if (!data.financial.done) {
    action = { text: t.nextFinancial, href: "/assessment/financial", cta: t.start };
  } else if (!data.mbti) {
    action = { text: t.nextMbti, href: "/assessment/mbti", cta: t.start };
  } else {
    action = { text: t.nextIntegrated, href: "/report/integrated", cta: t.view };
  }
  const badgeIcon: Record<string, React.ReactNode> = {
    brain: <Brain className="w-3.5 h-3.5" />,
    gauge: <Gauge className="w-3.5 h-3.5" />,
    target: <Target className="w-3.5 h-3.5" />,
    zap: <Zap className="w-3.5 h-3.5" />,
    sparkles: <Sparkles className="w-3.5 h-3.5" />,
    crown: <Crown className="w-3.5 h-3.5" />,
    compass: <Compass className="w-3.5 h-3.5" />,
  };
  const fact = FUN_FACTS[Math.floor(now / 86400000) % FUN_FACTS.length];
  const objectiveDone = [data.nBack.done, data.processingSpeed.done, data.taskSwitching.done, data.cognitiveLab.done, data.criticalThinking.done, data.decision.done].some(Boolean);
  const challengeHref = data.nBack.done ? "/assessment/n-back/take" : "/assessments";

  return (
    <section className="grid grid-cols-1 lg:grid-cols-5 gap-6 mb-8">
      <div className="lg:col-span-3 relative overflow-hidden rounded-2xl mq-surface mq-surface-rich mq-accent-glow p-6 md:p-8">
        <div className="pointer-events-none absolute inset-0 mq-hero-wash" />
        <div className="pointer-events-none absolute inset-0 mq-dotgrid opacity-30" />
        <div className="relative">
          <div className="flex flex-wrap items-center justify-between gap-5 mb-5">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <Sparkles className="w-4 h-4 text-indigo-400" />
                <h2 className="text-sm font-semibold">{t.todayTitle}</h2>
                {data.badges.main && (
                  <span className="mq-badge text-amber-300 border-amber-500/25 bg-amber-500/10">
                    {badgeIcon[data.badges.main.icon] || <Sparkles className="w-3 h-3" />}
                    {zhMode ? data.badges.main.labelZh : lang === "ja" ? data.badges.main.labelJa : data.badges.main.labelEn}
                  </span>
                )}
                {data.normsOptIn && (
                  <span className="mq-badge text-emerald-300 border-emerald-500/25 bg-emerald-500/10">
                    <ShieldCheck className="w-3 h-3" />{t.normsContributorLabel}
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-500">{t.todayDesc}</p>
            </div>
            <div className="flex items-center gap-4 shrink-0">
              <div className="text-right">
                <p className="text-xs font-mono text-slate-300">{doneCount}{t.of}6</p>
                <p className="text-[10px] text-slate-500">{doneCount === 6 ? t.allDone : t.remaining.replace("{n}", String(6 - doneCount))}</p>
              </div>
              <div className="relative h-12 w-12 rounded-full shrink-0" style={{ background: ringGradient }}>
                <div className="absolute rounded-full bg-navy-950 flex items-center justify-center" style={{ inset: 5 }}>
                  <span className="mq-numeral text-xs font-semibold text-slate-200">{doneCount}<span className="text-[8px] text-slate-500 ml-0.5">{t.of}6</span></span>
                </div>
              </div>
            </div>
          </div>
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-3 rounded-xl border border-amber-500/20 bg-amber-500/5 px-3.5 py-2.5">
              <div className="min-w-0">
                <p className="text-[10px] text-amber-400/80 mb-0.5">{t.brainFactTitle}</p>
                <p className="text-xs text-slate-300 leading-relaxed">{zhMode ? fact.zh : lang === "ja" ? fact.ja : fact.en}</p>
              </div>
              <Link href={challengeHref} className="inline-flex items-center gap-1 text-[10px] text-amber-400 shrink-0">{objectiveDone ? t.brainFactChallengeCta : t.brainFactChallengeLocked}<ArrowRight className="w-3 h-3" /></Link>
            </div>
            {!data.today.allCoreDone && data.today.nextAssessment && (
              <Link href={action.href} className="mq-task-row hover:border-indigo-500/40">
                <span className="mq-icon-tile w-8 h-8 shrink-0"><Compass className="w-4 h-4 text-indigo-400" /></span>
                <span className="flex-1 min-w-0 text-xs text-slate-300 leading-relaxed">{t.todayAssessment.replace("{label}", zhMode ? data.today.nextAssessment.labelZh : lang === "ja" ? (data.today.nextAssessment.labelJa || data.today.nextAssessment.labelEn) : data.today.nextAssessment.labelEn)}</span>
                <ArrowRight className="w-3.5 h-3.5 text-slate-600 shrink-0" />
              </Link>
            )}
            {data.today.nextLesson && (
              <Link href={`/growth/courses/${data.today.nextLesson.courseId}`} className="mq-task-row hover:border-emerald-500/40">
                <span className="mq-icon-tile w-8 h-8 shrink-0"><TrendingUp className="w-4 h-4 text-emerald-400" /></span>
                <span className="flex-1 min-w-0 text-xs text-slate-300 leading-relaxed">{t.todayLesson.replace("{course}", zhMode ? data.today.nextLesson.courseTitleZh : data.today.nextLesson.courseTitleEn).replace("{lesson}", zhMode ? data.today.nextLesson.lessonTitleZh : data.today.nextLesson.lessonTitleEn)}</span>
                <ArrowRight className="w-3.5 h-3.5 text-slate-600 shrink-0" />
              </Link>
            )}
            {data.today.courseReviewsDue.slice(0, 2).map((item) => {
              const courseTitle = lang === "ja" ? (COURSE_TITLE_JA[item.courseId] || item.courseTitleEn) : zhMode ? item.courseTitleZh : item.courseTitleEn;
              return (
                <Link key={item.courseId} href={`/growth/courses/${item.courseId}`} className="mq-task-row hover:border-cyan-500/40">
                  <span className="mq-icon-tile w-8 h-8 shrink-0"><RotateCcw className="w-4 h-4 text-cyan-400" /></span>
                  <span className="flex-1 min-w-0 text-xs text-slate-300 leading-relaxed">
                    {item.dueDays === 0
                      ? t.todayReviewCourse.replace("{course}", courseTitle)
                      : item.dueDays === 1
                        ? t.tomorrowReviewCourse.replace("{course}", courseTitle)
                        : t.inReviewCourse.replace("{n}", String(item.dueDays)).replace("{course}", courseTitle)}
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 text-slate-600 shrink-0" />
                </Link>
              );
            })}
            {data.today.reviewDue && (
              <Link href="/growth" className="mq-task-row hover:border-amber-500/40">
                <span className="mq-icon-tile w-8 h-8 shrink-0"><CheckCircle2 className="w-4 h-4 text-amber-400" /></span>
                <span className="flex-1 min-w-0 text-xs text-slate-300 leading-relaxed">{t.todayReview}</span>
                <ArrowRight className="w-3.5 h-3.5 text-slate-600 shrink-0" />
              </Link>
            )}
            <Link href="/growth" className="mq-task-row hover:border-rose-500/40">
              <span className="mq-icon-tile w-8 h-8 shrink-0"><Sparkles className="w-4 h-4 text-rose-400" /></span>
              <span className="flex-1 min-w-0 text-xs text-slate-300 leading-relaxed">{data.today.streak === 0 ? t.todayStreakStart : t.todayStreak.replace("{n}", String(data.today.streak))}</span>
              <ArrowRight className="w-3.5 h-3.5 text-slate-600 shrink-0" />
            </Link>
          </div>
        </div>
      </div>
      <div className="lg:col-span-2">
        <ProactiveCoachPanel />
        <CoachCheckinCard />
      </div>
    </section>
  );
}
