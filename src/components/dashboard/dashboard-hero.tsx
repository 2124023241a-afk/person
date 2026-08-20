import Link from "next/link";
import PwaInstallButton from "@/components/pwa-install-button";
import { useI18n } from "@/lib/i18n";
import { dashboardEn, dashboardJa, dashboardZh } from "@/lib/dashboard-strings";
import type { OverviewData } from "@/lib/dashboard-types";
import {
  ArrowRight,
  CheckCircle2,
  Compass,
  Crown,
  Sparkles,
  Target,
  TrendingUp,
} from "lucide-react";

export default function DashboardHero({ data, now }: { data: OverviewData; now: number }) {
  const t = useI18n(dashboardZh, dashboardEn, dashboardJa);
  const zhMode = t === dashboardZh;
  const doneCount = data.assessments.filter((a) => a.done).length;
  const trialDays = data.user.trialEndsAt && now ? Math.max(0, Math.ceil((new Date(data.user.trialEndsAt).getTime() - now) / 86400000)) : 0;
  const extra = [
    { active: Boolean(data.mbti) },
    { active: data.resilience.done },
    { active: data.lifestyle.done },
    { active: data.financial.done },
    { active: data.decision.done },
    { active: data.sjt.done },
    { active: data.criticalThinking.done },
    { active: data.disc.done },
    { active: data.wellbeing.done },
    { active: data.interpersonal.done },
    { active: data.cognitiveLab.done },
  ];
  const funDone = [data.chronotype.done, data.brainDominance.done, data.learningStyle.done].filter(Boolean).length;
  const extraActive = extra.filter((e) => e.active).length;

  return (
    <>
      <div className="mq-page-head">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <h1 className="text-[26px] font-semibold tracking-tight leading-tight">{t.greeting.replace("{name}", data.user.name)}</h1>
            {data.user.plan === "pro" && <span className="mq-badge bg-pink-500/15 text-pink-400 border-pink-500/25">{t.proPlan}</span>}
            {data.user.stripeStatus && ["active", "trialing", "past_due"].includes(data.user.stripeStatus) && <span className="mq-badge bg-cyan-500/15 text-cyan-400 border-cyan-500/25">{t.subscribed}</span>}
          </div>
          <p className="text-sm text-slate-400 mt-0.5 leading-relaxed">{data.user.isTrial ? `${t.trialBadge} · ${t.trialDays.replace("{n}", String(trialDays))}` : data.user.plan === "pro" ? t.proPlan : t.freePlan}</p>
        </div>
        <div className="flex items-center gap-3">
          <PwaInstallButton />
        </div>
      </div>

      {data.goal ? (
        <section className="mq-surface mq-surface-rich rounded-xl p-5 mb-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <Target className="w-4 h-4 text-indigo-400" />
                <h2 className="text-sm font-semibold">{t.goalTitle}</h2>
              </div>
              <p className="text-xs text-slate-400 break-words">{t.goalSub.replace("{role}", zhMode ? data.goal.nameZh : data.goal.nameEn)}</p>
            </div>
            <div className="flex items-center gap-6 shrink-0">
              <div className="text-right">
                <p className="text-[10px] text-slate-500">{t.goalFit}</p>
                <p className="text-xl font-semibold text-indigo-300 mq-numeral">{data.goal.fitScore != null ? `${data.goal.fitScore}%` : "—"}</p>
              </div>
              <div className="text-right">
                <p className="text-[10px] text-slate-500">{t.goalCoverage}</p>
                <p className="text-xl font-semibold text-slate-200 mq-numeral">{Math.round(data.goal.coverage * 100)}%</p>
              </div>
              <Link href="/goal" className="mq-ghost-btn px-3 py-2 text-xs">{t.goalCta}</Link>
            </div>
          </div>
          <div className="h-1.5 bg-navy-850/60 rounded-full overflow-hidden mt-4">
            <div className="h-full bg-gradient-to-r from-indigo-500 to-emerald-400 rounded-full" style={{ width: `${data.goal.fitScore ?? 0}%` }} />
          </div>
        </section>
      ) : (
        <section className="mq-surface mq-surface-rich rounded-xl p-5 mb-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <Target className="w-4 h-4 text-indigo-400" />
                <h2 className="text-sm font-semibold">{t.chooseGoal}</h2>
              </div>
              <p className="text-xs text-slate-400">{t.chooseGoalDesc}</p>
            </div>
            <Link href="/goal" className="mq-primary-btn px-4 py-2 text-xs">{t.chooseGoalCta}<ArrowRight className="w-3.5 h-3.5" /></Link>
          </div>
        </section>
      )}

      {doneCount === 0 && (
        <section className="mq-surface mq-surface-rich rounded-xl p-5 mb-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <Sparkles className="w-4 h-4 text-indigo-400" />
                <h2 className="text-sm font-semibold">{t.quickStartTitle}</h2>
              </div>
              <p className="text-xs text-slate-400 mb-3">{t.quickStartDesc}</p>
              <div className="flex flex-wrap gap-3 text-[10px] text-slate-400">
                <span className="inline-flex items-center gap-1.5"><Compass className="w-3.5 h-3.5 text-indigo-400" />{t.quickStartStep1}</span>
                <span className="inline-flex items-center gap-1.5"><Sparkles className="w-3.5 h-3.5 text-amber-400" />{t.quickStartStep2}</span>
                <span className="inline-flex items-center gap-1.5"><TrendingUp className="w-3.5 h-3.5 text-emerald-400" />{t.quickStartStep3}</span>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-2 shrink-0">
              <Link href="/assessment/big-five/take" data-track-event="quick_start_big_five" className="mq-primary-btn px-4 py-2 text-xs">
                {t.quickStartCta}<ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link href="/report/preview" data-track-event="quick_start_sample" className="mq-ghost-btn px-4 py-2 text-xs">{t.quickSample}</Link>
            </div>
          </div>
        </section>
      )}

      {data.user.isTrial && data.user.trialEndsAt && (
        <section className="mq-surface mq-surface-rich rounded-xl p-5 mb-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <Crown className="w-4 h-4 text-pink-400" />
                <h2 className="text-sm font-semibold">{t.trialProgressTitle}</h2>
              </div>
              <p className="text-xs text-slate-400">
                {t.trialProgressDesc
                  .replace("{n}", String(Math.max(0, trialDays)))
                  .replace("{core}", String(doneCount))
                  .replace("{courses}", String(data.growth.done))
                  .replace("{streak}", String(data.today.streak))}
              </p>
            </div>
            <Link href="/pricing" className="mq-primary-btn px-4 py-2 text-xs shrink-0">{t.trialProgressCta}<ArrowRight className="w-3.5 h-3.5" /></Link>
          </div>
        </section>
      )}

      <section className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-8">
        {[
          { label: t.statOverall, value: data.overallScore != null ? `${Math.round(data.overallScore)}%` : "—", icon: <Sparkles className="w-4 h-4" />, accent: "text-indigo-400 bg-indigo-500/15" },
          { label: t.statStreak, value: `${data.today.streak}`, icon: <TrendingUp className="w-4 h-4" />, accent: "text-emerald-400 bg-emerald-500/15" },
          { label: t.statCore, value: `${doneCount}/6`, icon: <CheckCircle2 className="w-4 h-4" />, accent: "text-cyan-400 bg-cyan-500/15" },
          { label: t.statModules, value: `${extraActive + funDone + (data.mbti ? 1 : 0)}`, icon: <Compass className="w-4 h-4" />, accent: "text-violet-400 bg-violet-500/15" },
        ].map((card) => (
          <div key={card.label} className="mq-surface mq-stat-card">
            <div>
              <p className="mq-stat-label">{card.label}</p>
              <p className="mq-stat-value mq-numeral">{card.value}</p>
            </div>
            <span className={"mq-stat-icon " + card.accent}>{card.icon}</span>
          </div>
        ))}
      </section>
    </>
  );
}
