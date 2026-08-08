import Link from "next/link";
import ReportSummary from "@/components/report-summary";
import ReportToc from "@/components/report-toc";
import { useI18n, useLang } from "@/lib/i18n";
import { integratedEn, integratedZh } from "@/lib/integrated-report-strings";
import type { IntegratedReport } from "@/lib/integrated";
import { DIMENSION_JA, PERSONA_JA, THEME_DESC_JA, THEME_TITLE_JA } from "@/lib/integrated-ja";
import {
  ArrowRight,
  Brain,
  Compass,
  HeartHandshake,
  Lightbulb,
  Ruler,
  Sprout,
  UserRound,
  Zap,
} from "lucide-react";

const pillarMeta: Record<string, { icon: React.ReactNode; titleKey: "bigFive" | "mi" | "values" | "eq" | "capability" | "cognitive"; descKey: "bigFiveDesc" | "miDesc" | "valuesDesc" | "eqDesc" | "capabilityDesc" | "cognitiveDesc"; accent: string; bar: string; href: string }> = {
  bigFive: { icon: <UserRound className="w-4 h-4" />, titleKey: "bigFive", descKey: "bigFiveDesc", accent: "text-indigo-400 bg-indigo-500/15", bar: "bg-indigo-500", href: "/report/big-five/latest" },
  multipleIntelligence: { icon: <Brain className="w-4 h-4" />, titleKey: "mi", descKey: "miDesc", accent: "text-emerald-400 bg-emerald-500/15", bar: "bg-emerald-500", href: "/report/multiple-intelligence/latest" },
  values: { icon: <Compass className="w-4 h-4" />, titleKey: "values", descKey: "valuesDesc", accent: "text-pink-400 bg-pink-500/15", bar: "bg-pink-500", href: "/report/values/latest" },
  eq: { icon: <HeartHandshake className="w-4 h-4" />, titleKey: "eq", descKey: "eqDesc", accent: "text-cyan-400 bg-cyan-500/15", bar: "bg-cyan-500", href: "/report/eq/latest" },
  capability: { icon: <Ruler className="w-4 h-4" />, titleKey: "capability", descKey: "capabilityDesc", accent: "text-rose-400 bg-rose-500/15", bar: "bg-rose-500", href: "/report/capability/latest" },
  cognitive: { icon: <Zap className="w-4 h-4" />, titleKey: "cognitive", descKey: "cognitiveDesc", accent: "text-amber-400 bg-amber-500/15", bar: "bg-amber-500", href: "/report/cognitive/latest" },
};

const resOrder = ["growthMindset", "learningAgility", "resilience", "perseverance"];
const resLabelsEn: Record<string, string> = { growthMindset: "Mindset", learningAgility: "Learning", resilience: "Recovery", perseverance: "Persistence" };
const resLabelsZh: Record<string, string> = { growthMindset: "心态", learningAgility: "学习", resilience: "恢复", perseverance: "坚持" };

export default function IntegratedOverview({ report }: { report: IntegratedReport }) {
  const t = useI18n(integratedZh, integratedEn);
  const { lang } = useLang();
  const jaMode = lang === "ja";
  const zhMode = t === integratedZh;
  const text = (item: { en: string; zh: string }) => (zhMode ? item.zh : item.en);
  const jaText = (item: { en: string; zh: string }) => (jaMode ? (DIMENSION_JA[item.en] || item.en) : text(item));
  const summaryItems = [
    { label: t.summaryOverall, value: report.overallScore != null ? `${Math.round(report.overallScore)}/100` : "—", tone: "info" as const },
    { label: t.summaryPersona, value: text(report.persona), tone: "info" as const },
    { label: t.summaryTheme, value: report.themes[0] ? text(report.themes[0]) : t.noThemes, tone: "info" as const },
    { label: t.summaryStrength, value: report.strengths[0] ? jaText(report.strengths[0]) : "—", tone: "good" as const },
    { label: t.summaryGap, value: report.development[0] ? jaText(report.development[0]) : "—", tone: "warn" as const },
  ];
  const tocItems = [
    { id: "summary", label: t.summaryTitle },
    { id: "persona", label: t.personaTitle },
    { id: "pillars", label: t.pillarsTitle },
    { id: "themes", label: t.themesTitle },
    { id: "growth", label: t.growthTitle },
    { id: "strengths", label: t.strengthsTitle },
    { id: "advice", label: t.adviceTitle },
    { id: "resources", label: t.resourcesTitle },
  ];

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <div className="w-8 h-8 rounded-lg bg-indigo-500/15 text-indigo-400 flex items-center justify-center"><Compass className="w-4 h-4" /></div>
            <h1 className="text-2xl font-semibold tracking-tight">{t.title}</h1>
          </div>
          <p className="text-sm text-slate-400">{t.subtitle}</p>
        </div>
        <span className={"text-[10px] px-3 py-1.5 rounded-full border font-medium " + (report.readiness === "complete" ? "text-emerald-400 border-emerald-500/20 bg-emerald-500/10" : report.readiness === "partial" ? "text-amber-400 border-amber-500/20 bg-amber-500/10" : "text-slate-400 border-slate-600/40 bg-slate-500/10")}>
          {report.readiness === "complete" ? t.completeBadge : report.readiness === "partial" ? t.partialBadge.replace("{n}", String(report.completion)) : t.emptyBadge}
        </span>
      </div>

      <ReportToc items={tocItems} />

      <section id="summary" className="mb-10">
        <ReportSummary title={t.summaryTitle} items={summaryItems} note={t.summaryNote} />
        <p className="text-xs text-slate-500 mt-6">{t.separateNote}</p>
      </section>

      <section id="persona" className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-10">
        <div className="mq-surface rounded-xl p-6 lg:col-span-1">
          <p className="text-xs text-slate-400 uppercase tracking-wider mb-3">{t.overall}</p>
          <div className="flex items-end gap-3 mb-4">
            <p className="text-5xl font-bold text-indigo-400">{report.overallScore ?? "—"}</p>
            <span className="text-sm text-slate-500 mb-1.5">/100</span>
          </div>
          <div className="h-2.5 bg-navy-850/50 rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-indigo-500 to-emerald-400 rounded-full transition-all duration-700" style={{ width: (report.overallScore ?? 0) + "%" }} />
          </div>
        </div>

        <div className="mq-surface rounded-xl p-6 lg:col-span-2">
          <div className="flex items-center gap-2 mb-3">
            <Lightbulb className="w-4 h-4 text-amber-400" />
            <h2 className="text-sm font-semibold">{t.personaTitle}</h2>
          </div>
          <p className="text-lg font-semibold text-slate-100 mb-2">{jaMode ? (PERSONA_JA[report.persona.en] || report.persona.en) : text(report.persona)}</p>
          <p className="text-xs text-slate-400 leading-relaxed">{report.themes[0] ? (jaMode ? (THEME_TITLE_JA[report.themes[0].en] || report.themes[0].en) : text(report.themes[0])) : t.noThemes}</p>
          <p className="text-[10px] text-slate-500 mt-3">{t.crossNote}</p>
        </div>
      </section>

      <section id="pillars" className="mb-10">
        <h2 className="text-sm font-semibold mb-4">{t.pillarsTitle}</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          {report.pillars.map((pillar) => {
            const meta = pillarMeta[pillar.key];
            return (
              <div key={pillar.key} className="p-4 rounded-xl mq-surface">
                <div className="flex items-center justify-between mb-4">
                  <div className={"w-9 h-9 rounded-lg flex items-center justify-center " + meta.accent}>{meta.icon}</div>
                  <span className={"text-[10px] px-2 py-0.5 rounded-full border " + (pillar.available ? "text-emerald-400 border-emerald-500/20 bg-emerald-500/10" : "text-slate-500 border-slate-700 bg-navy-850/50")}>
                    {pillar.available ? Math.round(pillar.score) + "%" : t.notTaken}
                  </span>
                </div>
                <h3 className="text-sm font-semibold mb-0.5">{t[meta.titleKey]}</h3>
                <p className="text-[10px] text-slate-500 mb-3">{t[meta.descKey]}</p>
                <div className="h-1.5 bg-navy-850/50 rounded-full overflow-hidden">
                  <div className={"h-full rounded-full transition-all duration-700 " + meta.bar} style={{ width: (pillar.available ? pillar.score : 0) + "%" }} />
                </div>
                <Link href={pillar.available ? meta.href : meta.href.replace("/latest", "")} className="inline-flex items-center gap-1 mt-3 text-[10px] text-slate-400 hover:text-slate-200 transition-colors">
                  {t.viewReport}<ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            );
          })}
        </div>
      </section>

      {report.resilience?.done && (
        <section id="resilience" className="mb-10">
          <div className="flex flex-wrap items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-lg bg-emerald-500/15 text-emerald-400 flex items-center justify-center"><Sprout className="w-4 h-4" /></div>
            <div>
              <h2 className="text-sm font-semibold">{t.resilienceTitle}</h2>
              <p className="text-xs text-slate-500">{t.resilienceDesc}</p>
            </div>
            <Link href="/report/resilience/latest" className="ml-auto inline-flex items-center gap-1 text-xs text-emerald-400 hover:text-emerald-300 transition-colors">{t.resilienceCta}<ArrowRight className="w-3 h-3" /></Link>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            {resOrder.map((key) => {
              const pct = Math.round(((report.resilience as unknown as Record<string, number>)[key] || 3) * 20);
              return (
                <div key={key} className="p-4 rounded-xl mq-surface">
                  <p className="text-[10px] text-slate-500 mb-1.5">{zhMode ? resLabelsZh[key] : resLabelsEn[key]}</p>
                  <div className="h-1.5 bg-navy-850/50 rounded-full overflow-hidden mb-2">
                    <div className="h-full bg-emerald-500 rounded-full" style={{ width: pct + "%" }} />
                  </div>
                  <p className="text-xs font-mono text-emerald-400">{pct}%</p>
                </div>
              );
            })}
          </div>
        </section>
      )}

      <section id="themes" className="mb-10">
        <h2 className="text-sm font-semibold mb-4">{t.themesTitle}</h2>
        {report.themes.length === 0 ? (
          <div className="p-6 rounded-xl mq-surface text-sm text-slate-500">{t.noThemes}</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {report.themes.map((themeItem) => (
              <div key={themeItem.key} className="p-4 rounded-xl mq-surface">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-semibold">{jaMode ? (THEME_TITLE_JA[themeItem.en] || themeItem.en) : text(themeItem)}</span>
                  <span className="text-xs font-mono text-indigo-400">{themeItem.score}%</span>
                </div>
                <div className="h-1.5 bg-navy-850/50 rounded-full overflow-hidden mb-3">
                  <div className="h-full bg-indigo-500 rounded-full" style={{ width: themeItem.score + "%" }} />
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">{jaMode ? (THEME_DESC_JA[themeItem.descriptionEn] || themeItem.descriptionEn) : (zhMode ? themeItem.descriptionZh : themeItem.descriptionEn)}</p>
              </div>
            ))}
          </div>
        )}
      </section>
    </>
  );
}
