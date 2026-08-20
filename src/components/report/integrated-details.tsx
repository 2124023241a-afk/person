import Link from "next/link";
import AddGoalButton from "@/components/add-goal-button";
import { useI18n, useLang } from "@/lib/i18n";
import { integratedEn, integratedZh } from "@/lib/integrated-report-strings";
import type { IntegratedReport } from "@/lib/integrated";
import { buildGrowthPlan } from "@/lib/integrated";
import { DIMENSION_JA, GROWTH_WEEK_TITLE_JA } from "@/lib/integrated-ja";
import { recommendationsZh, recommendationTypeZh } from "@/lib/recommendations-zh";
import { recommendationsJa, recommendationTypeJa } from "@/lib/recommendations-ja";
import {
  ArrowRight,
  BookOpen,
  Briefcase,
  Dumbbell,
  GraduationCap,
  Info,
  Lock,
  Sparkles,
  Target,
  TrendingUp,
} from "lucide-react";

const categoryIcon: Record<string, React.ReactNode> = {
  strength: <TrendingUp className="w-4 h-4" />,
  development: <Target className="w-4 h-4" />,
  career: <Briefcase className="w-4 h-4" />,
  wellbeing: <Sparkles className="w-4 h-4" />,
};

const resourceIcon: Record<string, React.ReactNode> = {
  book: <BookOpen className="w-4 h-4" />,
  course: <GraduationCap className="w-4 h-4" />,
  exercise: <Dumbbell className="w-4 h-4" />,
  career: <Briefcase className="w-4 h-4" />,
};

export default function IntegratedDetails({ report, isPro }: { report: IntegratedReport; isPro: boolean }) {
  const t = useI18n(integratedZh, integratedEn);
  const { lang } = useLang();
  const jaMode = lang === "ja";
  const zhMode = t === integratedZh;
  const text = (item: { en: string; zh: string }) => (zhMode ? item.zh : item.en);
  const jaText = (item: { en: string; zh: string }) => (jaMode ? (DIMENSION_JA[item.en] || item.en) : text(item));
  const missingLabel = (key: string) => key === "bigFive" ? t.bigFive : key === "multipleIntelligence" ? t.mi : key === "values" ? t.values : key === "eq" ? t.eq : key === "capability" ? t.capability : t.cognitive;
  const priorityClass = (p: string) => p === "high" ? "text-red-400 border-red-500/20 bg-red-500/10" : p === "medium" ? "text-amber-400 border-amber-500/20 bg-amber-500/10" : "text-slate-400 border-slate-600/30 bg-slate-500/10";
  const priorityLabel = (p: string) => p === "high" ? t.priorityHigh : p === "medium" ? t.priorityMedium : t.priorityLow;

  return (
    <>
      {isPro && (
        <section id="growth" className="mb-10">
          <h2 className="text-sm font-semibold mb-2">{t.growthTitle}</h2>
          <p className="text-xs text-slate-400 mb-4">{t.growthSub}</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {buildGrowthPlan(report).map((week) => (
              <div key={week.week} className="p-5 rounded-xl mq-surface">
                <div className="flex items-center justify-between gap-3 mb-2">
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-pink-500/15 text-pink-400 border border-pink-500/20 font-medium">Week {week.week}</span>
                  <h3 className="text-sm font-semibold">{jaMode ? (GROWTH_WEEK_TITLE_JA[week.titleEn] || week.titleEn) : (zhMode ? week.titleZh : week.titleEn)}</h3>
                </div>
                <p className="text-xs text-slate-400 mb-3">{zhMode ? week.focusZh : week.focusEn}</p>
                <ul className="space-y-1.5">
                  {(zhMode ? week.actionsZh : week.actionsEn).map((a, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs text-slate-300 leading-relaxed">
                      <span className="w-1.5 h-1.5 rounded-full bg-pink-400 mt-1.5 shrink-0" />
                      {a}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      )}

      <section id="strengths" className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
        <div className="rounded-xl mq-surface p-5">
          <h3 className="text-xs font-semibold text-emerald-400 uppercase tracking-wider mb-4">{t.strengthsTitle}</h3>
          {report.strengths.length === 0 ? <p className="text-xs text-slate-500">{t.noThemes}</p> : (
            <div className="space-y-3">
              {report.strengths.map((s) => (
                <div key={s.dimension} className="flex items-center gap-3">
                  <span className="text-xs text-slate-300 w-28 truncate">{jaText(s)}</span>
                  <div className="flex-1 h-1.5 bg-navy-850/50 rounded-full overflow-hidden">
                    <div className="h-full bg-emerald-500 rounded-full" style={{ width: s.score + "%" }} />
                  </div>
                  <span className="text-[10px] font-mono text-slate-500 w-8 text-right">{s.score}%</span>
                </div>
              ))}
            </div>
          )}
        </div>
        <div className="rounded-xl mq-surface p-5">
          <h3 className="text-xs font-semibold text-amber-400 uppercase tracking-wider mb-4">{t.developmentTitle}</h3>
          {report.development.length === 0 ? <p className="text-xs text-slate-500">—</p> : (
            <div className="space-y-3">
              {report.development.map((d) => (
                <div key={d.dimension} className="flex items-center gap-3">
                  <span className="text-xs text-slate-300 w-28 truncate">{jaText(d)}</span>
                  <div className="flex-1 h-1.5 bg-navy-850/50 rounded-full overflow-hidden">
                    <div className="h-full bg-amber-500 rounded-full" style={{ width: Math.min(100, d.score) + "%" }} />
                  </div>
                  <span className="text-[10px] font-mono text-slate-500 w-8 text-right">{d.score}%</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {isPro && report.advice.length > 0 && (
        <section id="advice" className="mb-10">
          <h2 className="text-sm font-semibold mb-4">{t.adviceTitle}</h2>
          <div className="space-y-3">
            {report.advice.map((item) => (
              <div key={item.id} className="p-5 rounded-xl mq-surface">
                <div className="flex items-start justify-between gap-4 mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-indigo-500/15 text-indigo-400 flex items-center justify-center">{categoryIcon[item.category]}</div>
                    <div>
                      <h3 className="text-sm font-semibold">{text(item)}</h3>
                      <span className={"text-[10px] px-2 py-0.5 rounded-full border inline-block mt-1 " + priorityClass(item.priority)}>{priorityLabel(item.priority)}</span>
                    </div>
                  </div>
                </div>
                <p className="text-xs text-slate-400 mb-3">{t.actions}</p>
                <ul className="space-y-2">
                  {item.actions.map((a, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs text-slate-300 leading-relaxed">
                      <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 mt-1.5 shrink-0" />
                      <span className="flex-1">{text(a)}</span>
                      <AddGoalButton title={text(a)} className="ml-auto shrink-0" />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      )}

      {isPro && report.resources.length > 0 && (
        <section id="resources" className="mb-10">
          <h2 className="text-sm font-semibold mb-4">{t.resourcesTitle}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {report.resources.map((rec, i) => {
              const recZh = recommendationsZh[rec.title];
              const recJa = jaMode ? recommendationsJa[rec.title] : null;
              const typeZh = recommendationTypeZh[rec.type];
              const recText = recJa ? recJa : zhMode && recZh ? recZh : null;
              return (
                <div key={i} className="p-4 rounded-xl mq-surface flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-indigo-500/15 text-indigo-400 flex items-center justify-center shrink-0">{resourceIcon[rec.type]}</div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-500/20 text-slate-400">{jaMode ? recommendationTypeJa[rec.type] : zhMode ? typeZh : rec.type}</span>
                      <span className="text-xs font-medium">{recText ? recText.title : rec.title}</span>
                    </div>
                    <p className="text-xs text-slate-500 leading-relaxed">{recText ? recText.description : rec.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {!isPro && (
        <section className="mb-10 rounded-xl border border-pink-500/25 bg-pink-500/10 p-6">
          <div className="flex items-center gap-2 mb-2">
            <Lock className="w-4 h-4 text-pink-400" />
            <h3 className="text-sm font-semibold text-pink-400">{t.lockedTitle}</h3>
          </div>
          <p className="text-xs text-slate-400 mb-4">{t.lockedDesc}</p>
          <div className="flex flex-wrap gap-3">
            <Link href="/report/store" className="inline-flex items-center gap-1.5 text-xs px-4 py-2 rounded-lg bg-pink-500 text-white font-semibold hover:bg-pink-400 transition-colors">
              {t.upgradeCta}<ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <Link href="/pricing" className="inline-flex items-center gap-1.5 text-xs px-4 py-2 rounded-lg bg-white/5 text-slate-300 border border-white/10 hover:bg-white/10 transition-colors">
              {t.subscriptionCta}<ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </section>
      )}

      {report.readiness !== "complete" && (
        <section className="mb-10 rounded-xl border border-amber-500/20 bg-amber-500/10 p-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h3 className="text-sm font-semibold text-amber-400 mb-1">{t.missingTitle}</h3>
              <p className="text-xs text-slate-400">{t.missingDesc}</p>
              {report.missing.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-3">
                  {report.missing.map((key) => (
                    <Link key={key} href={key === "bigFive" ? "/assessment/big-five" : key === "multipleIntelligence" ? "/assessment/multiple-intelligence" : "/assessment/cognitive"} className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-md bg-amber-500 text-black font-semibold hover:bg-amber-400 transition-colors">
                      {missingLabel(key)}<ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      <section className="rounded-xl mq-surface p-5 flex items-start gap-3">
        <Info className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" />
        <div>
          <p className="text-xs font-medium text-slate-300 mb-1">{t.disclaimerTitle}</p>
          <p className="text-xs text-slate-500 leading-relaxed">{t.disclaimer}</p>
        </div>
      </section>
    </>
  );
}
