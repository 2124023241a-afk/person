"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import AppHeader from "@/components/app-header";
import AddGoalButton from "@/components/add-goal-button";
import ReportSummary from "@/components/report-summary";
import ReportToc from "@/components/report-toc";
import { useAuth } from "@/components/providers";
import { useI18n, useLang } from "@/lib/i18n";
import { buildGrowthPlan, IntegratedReport } from "@/lib/integrated";
import { DIMENSION_JA, GROWTH_WEEK_TITLE_JA, PERSONA_JA, THEME_DESC_JA, THEME_TITLE_JA } from "@/lib/integrated-ja";
import { recommendationsZh, recommendationTypeZh } from "@/lib/recommendations-zh";
import { recommendationsJa, recommendationTypeJa } from "@/lib/recommendations-ja";
import {
  ArrowRight,
  BookOpen,
  Brain,
  Briefcase,
  Compass,
  Dumbbell,
  GraduationCap,
  HeartHandshake,
  Info,
  Lightbulb,
  Lock,
  Ruler,
  Sparkles,
  Sprout,
  Target,
  TrendingUp,
  UserRound,
  Zap,
} from "lucide-react";

const zh = {
  dashboard: "返回",
  title: "综合能力报告",
  subtitle: "把人格、智能与认知放在同一张图里，生成可执行的个人建议",
  completeBadge: "已整合 6 项测评",
  partialBadge: "已完成 {n}/6",
  emptyBadge: "暂无测评数据",
  separateNote: "每项测评保持独立结论：人格看倾向，智能看风格，价值观看优先级，EQ 看关系能力，能力档案看日常表现，认知看当前水平。",
  summaryTitle: "执行摘要",
  summaryOverall: "综合得分",
  summaryPersona: "交叉洞察",
  summaryTheme: "首要主题",
  summaryStrength: "核心优势",
  summaryGap: "发展空间",
  summaryNote: "把行动清单加入你的成长目标，30 天后重测对比变化。",
  overall: "综合得分",
  personaTitle: "交叉洞察",
  crossNote: "交叉洞察用于综合视角，不替代单项测评结论。",
  pillarsTitle: "六大能力支柱",
  resilienceTitle: "成长韧性",
  resilienceDesc: "成长心态、学习敏捷、心理韧性与坚毅，决定了你能否把计划稳定执行下去。",
  resilienceCta: "查看韧性报告",
  bigFive: "人格",
  bigFiveDesc: "行为与人格倾向",
  mi: "智能",
  miDesc: "智能优势风格",
  values: "价值观",
  valuesDesc: "动机与价值优先级",
  eq: "情绪与社交",
  eqDesc: "现实关系与团队能力",
  capability: "综合能力",
  capabilityDesc: "身体、语言与工作能力",
  cognitive: "认知",
  cognitiveDesc: "当前认知表现",
  notTaken: "未完成",
  viewReport: "查看单项报告",
  themesTitle: "突出优势主题",
  noThemes: "完成更多测评后，这里会显示你的组合优势。",
  strengthsTitle: "优势",
  developmentTitle: "发展空间",
  adviceTitle: "给你的行动建议",
  actions: "行动清单",
  resourcesTitle: "延伸资源",
  missingTitle: "还差几项测评",
  missingDesc: "完成全部六项测评后，综合报告会自动更新并给出更完整的建议。",
  takeAssessment: "去做测评",
  disclaimerTitle: "使用说明",
  disclaimer: "综合报告由六项测评的最近一次结果自动生成，用于个人发展与自我反思，不是临床诊断或职业决策工具。",
  priorityHigh: "优先",
  priorityMedium: "建议",
  priorityLow: "参考",
  error: "无法生成综合报告。",
  lockedTitle: "Pro 专属：完整行动建议",
  lockedDesc: "升级 Pro 后解锁完整行动清单、30 天成长计划、延伸资源与职业方向建议。",
  upgradeCta: "查看 Pro 方案",
  growthTitle: "30 天成长计划",
  growthSub: "把综合建议拆成四周可执行的行动计划，每周一个明确重点。",
};

const en: typeof zh = {
  dashboard: "Dashboard",
  title: "Integrated Report",
  subtitle: "Personality, intelligence, and cognition on one page - with actionable advice",
  completeBadge: "All 6 assessments integrated",
  partialBadge: "{n}/6 completed",
  emptyBadge: "No assessment data yet",
  separateNote: "Each assessment keeps its own conclusion: personality shows tendencies, intelligence shows style, values show priorities, EQ shows relationship skills, capability shows everyday performance, cognition shows current level.",
  summaryTitle: "Executive Summary",
  summaryOverall: "Overall Score",
  summaryPersona: "Cross-Assessment Insight",
  summaryTheme: "Top Theme",
  summaryStrength: "Core Strength",
  summaryGap: "Growth Area",
  summaryNote: "Add actions to your goals and re-assess after 30 days to compare the change.",
  overall: "Overall Score",
  personaTitle: "Cross-assessment Insights",
  crossNote: "Cross-assessment insights complement, not replace, individual reports.",
  pillarsTitle: "Six Ability Pillars",
  resilienceTitle: "Growth & Resilience",
  resilienceDesc: "Growth mindset, learning agility, resilience, and perseverance determine how steadily you can execute your plan.",
  resilienceCta: "View resilience report",
  bigFive: "Personality",
  bigFiveDesc: "Behavior & personality tendencies",
  mi: "Intelligence",
  miDesc: "Intelligence strengths & style",
  values: "Values",
  valuesDesc: "Motivation & priorities",
  eq: "EQ & Social",
  eqDesc: "Relationships & teamwork",
  capability: "Capability",
  capabilityDesc: "Body, language & work",
  cognitive: "Cognition",
  cognitiveDesc: "Current cognitive performance",
  notTaken: "Not taken",
  viewReport: "View report",
  themesTitle: "Signature Strengths",
  noThemes: "Complete more assessments and your combined strengths will appear here.",
  strengthsTitle: "Strengths",
  developmentTitle: "Growth Areas",
  adviceTitle: "Actionable Advice",
  actions: "Action Plan",
  resourcesTitle: "Resources",
  missingTitle: "Assessments Still Needed",
  missingDesc: "Finish all six assessments and this report will update automatically with a fuller picture.",
  takeAssessment: "Take assessment",
  disclaimerTitle: "How to use this report",
  disclaimer: "This report is generated automatically from your latest results for personal development and reflection. It is not a clinical diagnosis or a career decision tool.",
  priorityHigh: "Priority",
  priorityMedium: "Recommended",
  priorityLow: "Optional",
  error: "Unable to generate the integrated report.",
  lockedTitle: "Pro: Full Action Plan",
  lockedDesc: "Upgrade to Pro to unlock the complete action list, 30-day growth plan, resources, and career direction advice.",
  upgradeCta: "View Pro plans",
  growthTitle: "30-Day Growth Plan",
  growthSub: "Four weekly action blocks built from your integrated results, with one clear focus each week.",
};

const pillarMeta: Record<string, { icon: React.ReactNode; titleKey: "bigFive" | "mi" | "values" | "eq" | "capability" | "cognitive"; descKey: "bigFiveDesc" | "miDesc" | "valuesDesc" | "eqDesc" | "capabilityDesc" | "cognitiveDesc"; accent: string; bar: string; href: string }> = {
  bigFive: { icon: <UserRound className="w-4 h-4" />, titleKey: "bigFive", descKey: "bigFiveDesc", accent: "text-indigo-400 bg-indigo-500/15", bar: "bg-indigo-500", href: "/report/big-five/latest" },
  multipleIntelligence: { icon: <Brain className="w-4 h-4" />, titleKey: "mi", descKey: "miDesc", accent: "text-emerald-400 bg-emerald-500/15", bar: "bg-emerald-500", href: "/report/multiple-intelligence/latest" },
  values: { icon: <Compass className="w-4 h-4" />, titleKey: "values", descKey: "valuesDesc", accent: "text-pink-400 bg-pink-500/15", bar: "bg-pink-500", href: "/report/values/latest" },
  eq: { icon: <HeartHandshake className="w-4 h-4" />, titleKey: "eq", descKey: "eqDesc", accent: "text-cyan-400 bg-cyan-500/15", bar: "bg-cyan-500", href: "/report/eq/latest" },
  capability: { icon: <Ruler className="w-4 h-4" />, titleKey: "capability", descKey: "capabilityDesc", accent: "text-rose-400 bg-rose-500/15", bar: "bg-rose-500", href: "/report/capability/latest" },
  cognitive: { icon: <Zap className="w-4 h-4" />, titleKey: "cognitive", descKey: "cognitiveDesc", accent: "text-amber-400 bg-amber-500/15", bar: "bg-amber-500", href: "/report/cognitive/latest" },
};

const categoryIcon: Record<string, React.ReactNode> = {
  strength: <TrendingUp className="w-4 h-4" />,
  development: <Target className="w-4 h-4" />,
  career: <Briefcase className="w-4 h-4" />,
  wellbeing: <Sparkles className="w-4 h-4" />,
};

const resOrder = ["growthMindset", "learningAgility", "resilience", "perseverance"];
const resLabelsEn: Record<string, string> = { growthMindset: "Mindset", learningAgility: "Learning", resilience: "Recovery", perseverance: "Persistence" };
const resLabelsZh: Record<string, string> = { growthMindset: "心态", learningAgility: "学习", resilience: "恢复", perseverance: "坚持" };

const resourceIcon: Record<string, React.ReactNode> = {
  book: <BookOpen className="w-4 h-4" />,
  course: <GraduationCap className="w-4 h-4" />,
  exercise: <Dumbbell className="w-4 h-4" />,
  career: <Briefcase className="w-4 h-4" />,
};

export default function IntegratedReportPage() {
  const t = useI18n(zh, en);
  const { lang } = useLang();
  const jaMode = lang === "ja";
  const zhMode = t === zh;
  const { user } = useAuth();
  const isPro = user?.plan === "pro";
  const [data, setData] = useState<IntegratedReport | { error: string } | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/report/integrated").then(r => r.json()).then(d => {
      setData(d);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  if (loading) {
    return <div className="min-h-screen bg-navy-950 flex items-center justify-center"><div className="w-5 h-5 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin" /></div>;
  }

  if (!data || "error" in data) {
    return <div className="min-h-screen bg-navy-950 text-white"><AppHeader showUser backTo="/dashboard" backLabel={t.dashboard} /><div className="flex items-center justify-center" style={{ minHeight: "calc(100vh - 56px)" }}><div className="text-center"><p className="text-slate-400 mb-4">{t.error}</p><Link href="/dashboard" className="text-indigo-400 hover:text-indigo-300">{t.dashboard}</Link></div></div></div>;
  }

  const report = data;
  const text = (item: { en: string; zh: string }) => (zhMode ? item.zh : item.en);
  const jaText = (item: { en: string; zh: string }) => (jaMode ? (DIMENSION_JA[item.en] || item.en) : text(item));
  const summaryItems = [
    { label: t.summaryOverall, value: report.overallScore != null ? `${Math.round(report.overallScore)}/100` : "—", tone: "info" as const },
    { label: t.summaryPersona, value: text(report.persona), tone: "info" as const },
    { label: t.summaryTheme, value: report.themes[0] ? text(report.themes[0]) : t.noThemes, tone: "info" as const },
    { label: t.summaryStrength, value: report.strengths[0] ? jaText(report.strengths[0]) : "—", tone: "good" as const },
    { label: t.summaryGap, value: report.development[0] ? jaText(report.development[0]) : "—", tone: "warn" as const },
  ];
  const missingLabel = (key: string) => key === "bigFive" ? t.bigFive : key === "multipleIntelligence" ? t.mi : key === "values" ? t.values : key === "eq" ? t.eq : key === "capability" ? t.capability : t.cognitive;
  const priorityClass = (p: string) => p === "high" ? "text-red-400 border-red-500/20 bg-red-500/10" : p === "medium" ? "text-amber-400 border-amber-500/20 bg-amber-500/10" : "text-slate-400 border-slate-600/30 bg-slate-500/10";
  const priorityLabel = (p: string) => p === "high" ? t.priorityHigh : p === "medium" ? t.priorityMedium : t.priorityLow;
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
    <div className="min-h-screen bg-navy-950 text-white">
      <AppHeader showUser backTo="/dashboard" backLabel={t.dashboard} />
      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8 animate-fade-in">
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
            <Link href="/pricing" className="inline-flex items-center gap-1.5 text-xs px-4 py-2 rounded-lg bg-pink-500 text-white font-semibold hover:bg-pink-400 transition-colors">
              {t.upgradeCta}<ArrowRight className="w-3.5 h-3.5" />
            </Link>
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
      </main>
    </div>
  );
}
