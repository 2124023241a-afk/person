import Link from "next/link";
import PwaInstallButton from "@/components/pwa-install-button";
import { useI18n, useLang } from "@/lib/i18n";
import { dashboardEn, dashboardJa, dashboardZh } from "@/lib/dashboard-strings";
import type { OverviewData } from "@/lib/dashboard-types";
import { ArrowRight, Crown, Sparkles } from "lucide-react";

const introHref: Record<string, string> = {
  bigFive: "/assessment/big-five",
  multipleIntelligence: "/assessment/multiple-intelligence",
  values: "/assessment/values",
  eq: "/assessment/eq",
  capability: "/assessment/capability",
  cognitive: "/assessment/cognitive",
};

export default function DashboardHero({ data, now }: { data: OverviewData; now: number }) {
  const t = useI18n(dashboardZh, dashboardEn, dashboardJa);
  const { lang } = useLang();
  const zhMode = t === dashboardZh;
  const doneCount = data.assessments.filter((a) => a.done).length;
  const trialDays = data.user.trialEndsAt && now ? Math.max(0, Math.ceil((new Date(data.user.trialEndsAt).getTime() - now) / 86400000)) : 0;
  const extraCount = [
    Boolean(data.mbti),
    data.resilience.done,
    data.lifestyle.done,
    data.financial.done,
    data.decision.done,
    data.sjt.done,
    data.criticalThinking.done,
    data.disc.done,
    data.wellbeing.done,
    data.interpersonal.done,
    data.cognitiveLab.done,
  ].filter(Boolean).length;
  const funDone = [data.chronotype.done, data.brainDominance.done, data.learningStyle.done].filter(Boolean).length;
  const nextMissing = data.assessments.find((assessment) => !assessment.done);
  const nextLabel = nextMissing
    ? zhMode
      ? nextMissing.labelZh
      : lang === "ja"
        ? nextMissing.labelJa || nextMissing.labelEn
        : nextMissing.labelEn
    : null;
  const nextHref = nextMissing ? `${introHref[nextMissing.key] || "/assessment"}/take` : "/report/integrated";
  const goalLabel = data.goal ? (zhMode ? data.goal.nameZh : data.goal.nameEn) : null;

  return (
    <>
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="mq-display text-4xl leading-tight text-[var(--mq-text)]">{t.greeting.replace("{name}", data.user.name)}</h1>
          <p className="mt-2 text-sm text-[var(--mq-muted)]">{data.user.isTrial ? `${t.trialBadge} · ${t.trialDays.replace("{n}", String(trialDays))}` : data.user.plan === "pro" ? t.proPlan : t.freePlan}</p>
        </div>
        <div className="flex items-center gap-2">
          {data.user.plan === "pro" && <span className="rounded border border-[var(--mq-border)] px-2 py-1 text-xs font-medium text-[var(--mq-primary)]">{t.proPlan}</span>}
          {data.user.stripeStatus && ["active", "trialing", "past_due"].includes(data.user.stripeStatus) && <span className="rounded border border-[var(--mq-border)] px-2 py-1 text-xs text-[var(--mq-muted)]">{t.subscribed}</span>}
          <PwaInstallButton />
        </div>
      </div>

      <section data-dashboard-primary className="mb-8 border-y border-[var(--mq-border)] py-8">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 text-sm font-medium text-[var(--mq-primary)]">
              <Sparkles className="h-4 w-4" />
              {doneCount === 0 ? t.quickStartTitle : t.todayTitle}
            </div>
            <h2 className="mq-display mt-3 text-3xl leading-tight text-[var(--mq-text)] sm:text-4xl">
              {nextLabel ? t.nextMissing.replace("{label}", nextLabel) : t.allDone}
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-[var(--mq-muted)]">
              {doneCount === 0 ? t.quickStartDesc : data.goal && goalLabel ? t.goalSub.replace("{role}", goalLabel) : t.chooseGoalDesc}
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <Link href={nextHref} data-track-event="dashboard_primary_next" className="mq-primary-btn px-5">
                {nextMissing ? t.quickStartCta : t.view}
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/goal" className="mq-ghost-btn px-4">
                {data.goal ? t.goalCta : t.chooseGoalCta}
              </Link>
              <Link href="/report/preview" className="inline-flex min-h-11 items-center gap-1.5 px-2 text-sm text-[var(--mq-muted)] hover:text-[var(--mq-text)]">
                {t.quickSample}<ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
          <div className="grid min-w-[260px] grid-cols-2 gap-y-5 border-t border-[var(--mq-border)] pt-5 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
            <div>
              <p className="text-xs text-[var(--mq-muted)]">{t.statCore}</p>
              <p className="mq-numeral mt-1 text-2xl font-semibold text-[var(--mq-text)]">{doneCount}/6</p>
            </div>
            <div>
              <p className="text-xs text-[var(--mq-muted)]">{t.goalFit}</p>
              <p className="mq-numeral mt-1 text-2xl font-semibold text-[var(--mq-text)]">{data.goal?.fitScore != null ? `${data.goal.fitScore}%` : "—"}</p>
            </div>
            <div>
              <p className="text-xs text-[var(--mq-muted)]">{t.statStreak}</p>
              <p className="mq-numeral mt-1 text-2xl font-semibold text-[var(--mq-text)]">{data.today.streak}</p>
            </div>
            <div>
              <p className="text-xs text-[var(--mq-muted)]">{t.statModules}</p>
              <p className="mq-numeral mt-1 text-2xl font-semibold text-[var(--mq-text)]">{extraCount + funDone}</p>
            </div>
          </div>
        </div>
      </section>

      {data.user.isTrial && data.user.trialEndsAt && (
        <section className="mb-8 border border-[var(--mq-border)] bg-[var(--mq-surface-muted)] p-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="min-w-0">
              <div className="mb-1 flex items-center gap-2">
                <Crown className="h-4 w-4 text-[var(--mq-primary)]" />
                <h2 className="text-sm font-semibold">{t.trialProgressTitle}</h2>
              </div>
              <p className="text-sm leading-6 text-[var(--mq-muted)]">
                {t.trialProgressDesc
                  .replace("{n}", String(Math.max(0, trialDays)))
                  .replace("{core}", String(doneCount))
                  .replace("{courses}", String(data.growth.done))
                  .replace("{streak}", String(data.today.streak))}
              </p>
            </div>
            <Link href="/pricing" className="mq-ghost-btn shrink-0 px-4">{t.trialProgressCta}<ArrowRight className="w-3.5 h-3.5" /></Link>
          </div>
        </section>
      )}
    </>
  );
}
