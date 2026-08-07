"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, ResponsiveContainer } from "recharts";
import AppHeader from "@/components/app-header";
import AssessmentInfoSection from "@/components/assessment-info-section";
import AddGoalButton from "@/components/add-goal-button";
import ReportSummary from "@/components/report-summary";
import { RESILIENCE_INFO } from "@/lib/assessment-info";
import { resilienceDimensions } from "@/lib/questions/resilience";
import { getResilienceGrowth, getResilienceInsights } from "@/lib/resilience-report";
import { translateWarning } from "@/lib/quality-zh";
import { useI18n } from "@/lib/i18n";
import { ResilienceLatestData } from "@/lib/api-types";
import { AlertTriangle, ArrowRight, History, Printer, RotateCcw, Sparkles } from "lucide-react";

const zh = {
  dashboard: "返回",
  title: "成长韧性报告",
  subtitle: "成长韧性雷达",
  withComparison: " · 含对比",
  print: "打印",
  history: "历史",
  retake: "重测",
  integratedBanner: "查看跨测评综合建议",
  profile: "成长韧性雷达",
  topSkills: "优势维度",
  growth: "发展空间",
  actions: "具体行动",
  noAssessment: "未找到测评记录。",
  takeAssessment: "去做测评",
  note: "成长心态、学习敏捷、心理韧性与坚毅都是可以通过练习改变的习惯与信念。",
  qualityTitle: "作答质量提示",
  summaryTitle: "执行摘要",
  summaryStrength: "核心优势",
  summaryGap: "成长空间",
  summaryFocus: "本周焦点",
  summaryNote: "建议把成长空间中的第一项行动加入你的成长目标。",
};

const en: typeof zh = {
  dashboard: "Dashboard",
  title: "Growth & Resilience Report",
  subtitle: "Growth Resilience Radar",
  withComparison: " - with comparison",
  print: "Print",
  history: "History",
  retake: "Retake",
  integratedBanner: "View cross-assessment advice",
  profile: "Growth Resilience Radar",
  topSkills: "Signature Strengths",
  growth: "Growth Areas",
  actions: "Specific Actions",
  noAssessment: "No assessment found.",
  takeAssessment: "Take the assessment",
  note: "Growth mindset, learning agility, resilience, and perseverance are habits and beliefs that improve with deliberate practice.",
  qualityTitle: "Response Quality",
  summaryTitle: "Executive Summary",
  summaryStrength: "Core Strength",
  summaryGap: "Growth Area",
  summaryFocus: "This Week",
  summaryNote: "Add the first action from your growth area to your personal goals.",
};

export default function ResilienceReport() {
  const t = useI18n(zh, en);
  const zhMode = t === zh;
  const [data, setData] = useState<ResilienceLatestData | { error: string } | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/assessment/resilience/latest").then((r) => r.json()).then((d) => {
      setData(d);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  if (loading) return <div className="min-h-screen bg-navy-950 flex items-center justify-center"><div className="w-5 h-5 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin" /></div>;

  if (!data || "error" in data || !data.current) {
    return <div className="min-h-screen bg-navy-950 text-white"><AppHeader showUser backTo="/dashboard" backLabel={t.dashboard} /><div className="flex items-center justify-center" style={{ minHeight: "calc(100vh - 56px)" }}><div className="text-center"><p className="text-slate-400 mb-4">{(data as { error?: string } | null)?.error || t.noAssessment}</p><Link href="/assessment/resilience" className="text-emerald-400 hover:text-emerald-300">{t.takeAssessment}</Link></div></div></div>;
  }

  const current = data.current;
  const previous = data.previous;
  const currentScores = current as unknown as Record<string, number>;
  const previousScores = previous ? (previous as unknown as Record<string, number>) : null;
  const chartData = resilienceDimensions.map((d) => ({
    dimension: zhMode ? d.labelZh : d.label,
    score: Math.round((currentScores[d.key] || 3) * 20),
    ...(previousScores ? { previous: Math.round((previousScores[d.key] || 3) * 20) } : {}),
  }));
  const insights = getResilienceInsights(currentScores, 3);
  const growth = getResilienceGrowth(currentScores, 2);
  const warnings = data.quality?.warnings || [];
  const summaryItems = [
    { label: t.summaryStrength, value: insights[0] ? (zhMode ? insights[0].titleZh : insights[0].titleEn) : "—", tone: "good" as const },
    { label: t.summaryGap, value: growth[0] ? (zhMode ? growth[0].titleZh : growth[0].titleEn) : "—", tone: "warn" as const },
    { label: t.summaryFocus, value: growth[0] ? (zhMode ? growth[0].actionsZh[0] : growth[0].actionsEn[0]) : "—", tone: "info" as const },
  ];

  return (
    <div className="min-h-screen bg-navy-950 text-white">
      <AppHeader showUser backTo="/dashboard" backLabel={t.dashboard} />
      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-8 animate-fade-in">
        <Link href="/report/integrated" className="mb-6 flex items-center gap-2 rounded-lg border border-indigo-500/20 bg-indigo-500/10 px-4 py-2.5 text-xs text-indigo-300 hover:bg-indigo-500/15 transition-colors">
          <Sparkles className="w-3.5 h-3.5" />
          {t.integratedBanner}
          <ArrowRight className="w-3.5 h-3.5 ml-auto" />
        </Link>
        <div className="flex flex-wrap items-center justify-between gap-3 mb-8">
          <div><h1 className="text-2xl font-semibold mb-1">{t.title}</h1><p className="text-sm text-slate-400">{t.subtitle}{previous ? t.withComparison : ""}</p></div>
          <div className="flex items-center gap-3">
            <button onClick={() => window.print()} className="no-print inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-md bg-slate-500/10 text-slate-400 border border-slate-500/20 hover:bg-slate-500/20 transition-colors"><Printer className="w-3.5 h-3.5" />{t.print}</button>
            <Link href="/report/resilience/history" className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-md bg-slate-500/10 text-slate-400 border border-slate-500/20 hover:bg-slate-500/20 transition-colors"><History className="w-3.5 h-3.5" />{t.history}</Link>
            <Link href="/assessment/resilience" className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-md bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 hover:bg-emerald-500/20 transition-colors"><RotateCcw className="w-3.5 h-3.5" />{t.retake}</Link>
          </div>
        </div>

        <ReportSummary title={t.summaryTitle} items={summaryItems} note={t.summaryNote} />

        {warnings.length > 0 && (
          <div className="mb-8 rounded-xl border border-amber-500/25 bg-amber-500/10 p-4">
            <div className="flex items-center gap-2 mb-1">
              <AlertTriangle className="w-4 h-4 text-amber-400" />
              <h2 className="text-xs font-semibold text-amber-400">{t.qualityTitle}</h2>
            </div>
            <ul className="space-y-1">
              {warnings.map((w, i) => (
                <li key={i} className="text-xs text-amber-300/80 leading-relaxed">{zhMode ? translateWarning(w) : w}</li>
              ))}
            </ul>
          </div>
        )}

        <div className="mq-surface rounded-xl p-8 mb-10">
          <h2 className="text-sm font-semibold mb-6">{t.profile}</h2>
          <ResponsiveContainer width="100%" height={380}>
            <RadarChart data={chartData} cx="50%" cy="50%" outerRadius="72%" margin={{ top: 40, right: 40, bottom: 40, left: 40 }}>
              <PolarGrid stroke="#24252a" />
              <PolarAngleAxis dataKey="dimension" tick={{ fill: "#9b9ca1", fontSize: 11 }} />
              <PolarRadiusAxis domain={[0, 100]} tick={false} axisLine={false} />
              <Radar name={t.topSkills} dataKey="score" stroke="#34d399" fill="#34d399" fillOpacity={0.22} />
              {previous && <Radar name={zhMode ? "上次" : "Previous"} dataKey="previous" stroke="#52525b" fill="#52525b" fillOpacity={0.15} strokeDasharray="4 4" />}
            </RadarChart>
          </ResponsiveContainer>
          <p className="text-xs text-slate-500 text-center mt-3">{t.note}</p>
        </div>

        <section className="mb-10">
          <h2 className="text-sm font-semibold mb-4">{t.topSkills}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {insights.map((item) => (
              <div key={item.key} className="p-5 rounded-xl mq-surface">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-emerald-500/15 text-emerald-400 flex items-center justify-center"><Sparkles className="w-4 h-4" /></div>
                    <span className="text-sm font-semibold">{zhMode ? item.titleZh : item.titleEn}</span>
                  </div>
                  <span className="text-xs font-mono text-emerald-400">{item.score}%</span>
                </div>
                <p className="text-xs text-slate-400 mb-3">{zhMode ? item.descriptionZh : item.descriptionEn}</p>
                <p className="text-[10px] text-slate-500 mb-1">{t.actions}</p>
                <ul className="space-y-2">
                  {(zhMode ? item.actionsZh : item.actionsEn).map((a, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs text-slate-300 leading-relaxed">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-1.5 shrink-0" />
                      <span className="flex-1">{a}</span>
                      <AddGoalButton title={a} className="ml-auto shrink-0" />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {growth.length > 0 && (
          <section className="mb-10">
            <h2 className="text-sm font-semibold mb-4">{t.growth}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {growth.map((item) => (
                <div key={item.key} className="p-4 rounded-xl mq-surface">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-semibold">{zhMode ? item.titleZh : item.titleEn}</span>
                    <span className="text-xs font-mono text-slate-500">{item.score}%</span>
                  </div>
                  <p className="text-xs text-slate-500 leading-relaxed">{zhMode ? item.descriptionZh : item.descriptionEn}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        <AssessmentInfoSection info={RESILIENCE_INFO} />
      </main>
    </div>
  );
}
