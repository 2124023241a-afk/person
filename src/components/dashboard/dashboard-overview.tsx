import Link from "next/link";
import { useI18n, useLang } from "@/lib/i18n";
import { dashboardEn, dashboardJa, dashboardZh } from "@/lib/dashboard-strings";
import type { OverviewData } from "@/lib/dashboard-types";
import { funTypeLabel } from "@/lib/fun-labels";
import {
  ArrowRight,
  Brain,
  CheckCircle2,
  Compass,
  GraduationCap,
  HeartHandshake,
  Ruler,
  Sunrise,
  TrendingUp,
  UserRound,
  Zap,
} from "lucide-react";

const pillarMeta: Record<string, { icon: React.ReactNode; titleKey: "bigFive" | "mi" | "values" | "eq" | "capability" | "cognitive"; accent: string; bar: string }> = {
  bigFive: { icon: <UserRound className="w-4 h-4" />, titleKey: "bigFive", accent: "text-[var(--mq-primary)] bg-transparent", bar: "bg-indigo-500" },
  multipleIntelligence: { icon: <Brain className="w-4 h-4" />, titleKey: "mi", accent: "text-[var(--mq-primary)] bg-transparent", bar: "bg-indigo-500" },
  values: { icon: <Compass className="w-4 h-4" />, titleKey: "values", accent: "text-[var(--mq-primary)] bg-transparent", bar: "bg-indigo-500" },
  eq: { icon: <HeartHandshake className="w-4 h-4" />, titleKey: "eq", accent: "text-[var(--mq-primary)] bg-transparent", bar: "bg-indigo-500" },
  capability: { icon: <Ruler className="w-4 h-4" />, titleKey: "capability", accent: "text-[var(--mq-primary)] bg-transparent", bar: "bg-indigo-500" },
  cognitive: { icon: <Zap className="w-4 h-4" />, titleKey: "cognitive", accent: "text-[var(--mq-primary)] bg-transparent", bar: "bg-indigo-500" },
};

const introHref: Record<string, string> = {
  bigFive: "/assessment/big-five",
  multipleIntelligence: "/assessment/multiple-intelligence",
  values: "/assessment/values",
  eq: "/assessment/eq",
  capability: "/assessment/capability",
  cognitive: "/assessment/cognitive",
};

export default function DashboardOverview({
  data,
  view,
  setView,
}: {
  data: OverviewData;
  view: "core" | "all";
  setView: (view: "core" | "all") => void;
}) {
  const t = useI18n(dashboardZh, dashboardEn, dashboardJa);
  const { lang } = useLang();
  const doneCount = data.assessments.filter((a) => a.done).length;
  const extra = [
    { label: t.mbtiName, metric: data.mbti ? data.mbti.type : "", href: data.mbti ? "/report/mbti/latest" : "/assessment/mbti/take", active: Boolean(data.mbti) },
    { label: t.resilienceName, metric: data.resilience.done ? `${Math.round((data.resilience.growthMindset || 3) * 20)}%` : "", href: data.resilience.done ? "/report/resilience/latest" : "/assessment/resilience/take", active: data.resilience.done },
    { label: t.lifestyleName, metric: data.lifestyle.done ? `${Math.round(data.lifestyle.energyIndex)}/100` : "", href: data.lifestyle.done ? "/report/lifestyle/latest" : "/assessment/lifestyle/take", active: data.lifestyle.done },
    { label: t.financialName, metric: data.financial.done ? `${Math.round(data.financial.financialHealthIndex)}/100` : "", href: data.financial.done ? "/report/financial/latest" : "/assessment/financial/take", active: data.financial.done },
    { label: t.decisionName, metric: data.decision.done ? `${Math.round(data.decision.decisionIndex)}/100` : "", href: data.decision.done ? "/report/decision/latest" : "/assessment/decision/take", active: data.decision.done },
    { label: t.sjtName, metric: data.sjt.done ? `${Math.round(data.sjt.overallScore)}%` : "", href: data.sjt.done ? "/report/sjt/latest" : "/assessment/sjt/take", active: data.sjt.done },
    { label: t.criticalThinkingName, metric: data.criticalThinking.done ? `${Math.round(data.criticalThinking.overallScore)}/100` : "", href: data.criticalThinking.done ? "/report/critical-thinking/latest" : "/assessment/critical-thinking/take", active: data.criticalThinking.done },
    { label: t.discName, metric: data.disc.done ? data.disc.dominant : "", href: data.disc.done ? "/report/disc/latest" : "/assessment/disc/take", active: data.disc.done },
    { label: t.wellbeingName, metric: data.wellbeing.done ? `${Math.round(data.wellbeing.wellbeingIndex)}/100` : "", href: data.wellbeing.done ? "/report/wellbeing/latest" : "/assessment/wellbeing/take", active: data.wellbeing.done },
    { label: t.interpersonalName, metric: data.interpersonal.done ? `${Math.round(data.interpersonal.empathyBalance)}/100` : "", href: data.interpersonal.done ? "/report/interpersonal/latest" : "/assessment/interpersonal/take", active: data.interpersonal.done },
    { label: t.labName, metric: data.cognitiveLab.done ? `${Math.round(data.cognitiveLab.overallScore)}/100` : "", href: data.cognitiveLab.done ? "/report/cognitive-lab/latest" : "/assessment/cognitive-lab/take", active: data.cognitiveLab.done },
  ];
  const funTests = [
    { name: t.chronotypeName, done: data.chronotype.done, metric: funTypeLabel("chronotype", data.chronotype.type, lang), href: data.chronotype.done ? "/report/chronotype/latest" : "/assessment/chronotype/take", icon: <Sunrise className="w-4 h-4" />, accent: "text-amber-400 bg-amber-500/15" },
    { name: t.brainName, done: data.brainDominance.done, metric: funTypeLabel("brain", data.brainDominance.type, lang), href: data.brainDominance.done ? "/report/brain-dominance/latest" : "/assessment/brain-dominance/take", icon: <Brain className="w-4 h-4" />, accent: "text-purple-400 bg-purple-500/15" },
    { name: t.learningName, done: data.learningStyle.done, metric: funTypeLabel("learning", data.learningStyle.type, lang), href: data.learningStyle.done ? "/report/learning-style/latest" : "/assessment/learning-style/take", icon: <GraduationCap className="w-4 h-4" />, accent: "text-teal-400 bg-teal-500/15" },
  ];
  const extraActive = extra.filter((e) => e.active).length;
  const funDone = funTests.filter((f) => f.done).length;

  return (
    <>
      <section className="mb-8">
        <div className="mq-section-head">
          <span className="w-1.5 h-1.5 rounded-full bg-teal-400/80 shrink-0" />
          <TrendingUp className="w-4 h-4 text-emerald-400" />
          <h2 className="text-sm font-semibold">{t.overviewTitle}</h2>
          <span className="mq-eyebrow">{t.journey} {doneCount}/6</span>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
          <p className="text-xs text-slate-400">{t.overviewNote}</p>
          <div className="mq-seg">
            <button onClick={() => setView("core")} aria-pressed={view === "core"}>{t.viewCore}</button>
            <button onClick={() => setView("all")} aria-pressed={view === "all"}>{t.viewAll}</button>
          </div>
        </div>

        <div className="mb-6">
          <div className="mq-section-head mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-teal-400/80 shrink-0" />
            <p className="mq-eyebrow">{t.mainTitle}</p>
            <span className="text-[10px] text-slate-600 ml-auto">{doneCount}/6</span>
          </div>
          <div className="border-t border-[var(--mq-border)]">
            {data.assessments.map((a) => {
              const meta = pillarMeta[a.key] || pillarMeta.bigFive;
              return (
                <Link key={a.key} href={a.done ? a.href : `${introHref[a.key]}/take`} className="group grid grid-cols-[32px_minmax(0,1fr)_auto] items-center gap-3 border-b border-[var(--mq-border)] px-1 py-4 transition-colors hover:bg-[var(--mq-surface-muted)]">
                  <span className={"flex h-8 w-8 items-center justify-center rounded-md border border-[var(--mq-border)] " + meta.accent}>{meta.icon}</span>
                  <span className="min-w-0">
                    <span className="block text-sm font-semibold text-[var(--mq-text)]">{t[meta.titleKey]}</span>
                    <span className="mq-progress mt-2 block">
                      <span className={meta.bar} style={{ width: (a.done ? a.score : 0) + "%" }} />
                    </span>
                  </span>
                  <span className="flex items-center gap-2 text-xs text-[var(--mq-muted)]">
                    {a.done ? `${Math.round(a.score)}%` : t.start}
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>

        {view === "all" && (
          <div>
            <div className="mq-section-head mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-teal-400/80 shrink-0" />
              <p className="mq-eyebrow">{t.extraTitle}</p>
              <span className="text-[10px] text-slate-600 ml-auto">{extraActive}/{extra.length}</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mq-stagger">
              {extra.map((item) => (
                <Link key={item.label} href={item.href} className="mq-surface mq-surface-hover mq-hover-glow flex items-center justify-between gap-3 p-4 rounded-xl group">
                  <span className="min-w-0">
                    <span className={"block text-xs font-medium leading-snug break-words " + (item.active ? "text-slate-200" : "text-slate-500")}>{item.label}</span>
                    <span className={"block text-[10px] font-mono mt-1 " + (item.active ? "text-emerald-400" : "text-slate-600")}>{item.metric || t.notDone}</span>
                  </span>
                  {item.active && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 transition-transform group-hover:scale-110" />}
                </Link>
              ))}
            </div>
          </div>
        )}
      </section>

      {view === "all" && (
        <section className="mb-8">
          <div className="mq-section-head">
            <span className="w-1.5 h-1.5 rounded-full bg-teal-400/80 shrink-0" />
            <Sunrise className="w-4 h-4 text-amber-400" />
            <h2 className="text-sm font-semibold">{t.funTitle}</h2>
            <span className="mq-eyebrow">{funDone}/3 · {t.funNote}</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mq-stagger">
            {funTests.map((item) => (
              <Link key={item.name} href={item.href} className={"mq-surface mq-surface-hover mq-hover-glow rounded-2xl p-4 group " + (item.done ? "" : "border-dashed")}>
                <div className="flex items-center gap-2 mb-3">
                  <div className={"w-8 h-8 rounded-lg flex items-center justify-center transition-transform group-hover:scale-110 " + item.accent}>{item.icon}</div>
                  <p className="text-sm font-semibold truncate">{item.name}</p>
                </div>
                <p className={"text-lg font-bold mb-2 break-words " + (item.done ? "text-slate-100" : "text-slate-600")}>{item.done ? item.metric : t.notDone}</p>
                <span className="inline-flex items-center gap-1 text-xs text-indigo-400 transition-all group-hover:gap-1.5">{item.done ? t.view : t.start}<ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-0.5" /></span>
              </Link>
            ))}
          </div>
        </section>
      )}
    </>
  );
}
