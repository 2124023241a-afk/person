"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import AppHeader from "@/components/app-header";
import AssessmentInfoSection from "@/components/assessment-info-section";
import ReportSummary, { ReportSummaryItem } from "@/components/report-summary";
import { WELLBEING_INFO } from "@/lib/assessment-info";
import { translateWarning } from "@/lib/quality-zh";
import { useI18n } from "@/lib/i18n";
import { WellbeingLatestData } from "@/lib/api-types";
import { AlertTriangle, Heart, History, Printer, RotateCcw, Sparkles } from "lucide-react";

const zh = {
  dashboard: "返回",
  title: "压力与生活质量报告",
  subtitle: "压力、满意、意义与情绪平衡",
  print: "打印",
  history: "历史",
  retake: "重测",
  indexTitle: "生活质量指数",
  stress: "压力",
  satisfaction: "生活满意度",
  meaning: "意义感",
  emotion: "情绪平衡",
  referenceTitle: "参考区间",
  metric: "指标",
  value: "你的数值",
  benchmark: "参考结论",
  stressRaw: "压力原始分",
  satisfactionRaw: "满意度原始分",
  meaningRaw: "意义感原始分",
  emotionRaw: "情绪平衡分",
  stressLow: "压力较低",
  stressMid: "中等压力",
  stressHigh: "压力偏高",
  satLow: "满意度偏低",
  satMid: "满意度一般",
  satHigh: "满意度较高",
  meanLow: "意义感一般",
  meanHigh: "意义感较高",
  emoLow: "负向情绪偏多",
  emoMid: "情绪平衡一般",
  emoHigh: "情绪平衡良好",
  actionsTitle: "建议",
  summaryTitle: "执行摘要",
  summaryIndex: "生活质量指数",
  summaryStress: "压力",
  summaryMeaning: "意义感",
  summaryNote: "压力高时先保护睡眠和恢复；满意度低时检查时间和精力分配。",
  noAssessment: "未找到评估记录。",
  takeAssessment: "去做评估",
  qualityTitle: "作答质量提示",
};

const en: typeof zh = {
  dashboard: "Dashboard",
  title: "Stress & Wellbeing Report",
  subtitle: "Stress, satisfaction, meaning, and emotional balance",
  print: "Print",
  history: "History",
  retake: "Retake",
  indexTitle: "Wellbeing Index",
  stress: "Stress",
  satisfaction: "Life Satisfaction",
  meaning: "Meaning",
  emotion: "Emotional Balance",
  referenceTitle: "Reference Ranges",
  metric: "Metric",
  value: "Your value",
  benchmark: "Reference",
  stressRaw: "Stress raw score",
  satisfactionRaw: "Satisfaction raw score",
  meaningRaw: "Meaning raw score",
  emotionRaw: "Emotional balance",
  stressLow: "Low stress",
  stressMid: "Moderate stress",
  stressHigh: "Elevated stress",
  satLow: "Below average satisfaction",
  satMid: "Average satisfaction",
  satHigh: "High satisfaction",
  meanLow: "Average meaning",
  meanHigh: "Strong meaning",
  emoLow: "More negative affect",
  emoMid: "Average emotional balance",
  emoHigh: "Good emotional balance",
  actionsTitle: "Suggestions",
  summaryTitle: "Executive Summary",
  summaryIndex: "Wellbeing Index",
  summaryStress: "Stress",
  summaryMeaning: "Meaning",
  summaryNote: "When stress is high, protect sleep and recovery first; when satisfaction is low, review how time and energy are allocated.",
  noAssessment: "No assessment found.",
  takeAssessment: "Take the assessment",
  qualityTitle: "Response Quality",
};

export default function WellbeingReport() {
  const t = useI18n(zh, en);
  const zhMode = t === zh;
  const [data, setData] = useState<WellbeingLatestData | { error: string } | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/assessment/wellbeing/latest").then((r) => r.json()).then((d) => {
      setData(d);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  if (loading) return <div className="min-h-screen bg-navy-950 flex items-center justify-center"><div className="w-5 h-5 border-2 border-rose-500 border-t-transparent rounded-full animate-spin" /></div>;

  if (!data || "error" in data) {
    return <div className="min-h-screen bg-navy-950 text-white"><AppHeader showUser backTo="/dashboard" backLabel={t.dashboard} /><div className="flex items-center justify-center" style={{ minHeight: "calc(100vh - 56px)" }}><div className="text-center"><p className="text-slate-400 mb-4">{data?.error || t.noAssessment}</p><Link href="/assessment/wellbeing" className="text-rose-400 hover:text-rose-300">{t.takeAssessment}</Link></div></div></div>;
  }

  const c = data.current;
  const stressLabel = c.stressRaw <= 13 ? t.stressLow : c.stressRaw <= 26 ? t.stressMid : t.stressHigh;
  const satLabel = c.satisfactionRaw < 15 ? t.satLow : c.satisfactionRaw < 25 ? t.satMid : t.satHigh;
  const meanLabel = c.meaningRaw >= 24 ? t.meanHigh : t.meanLow;
  const emoLabel = c.emotionalBalance >= 70 ? t.emoHigh : c.emotionalBalance >= 50 ? t.emoMid : t.emoLow;
  const summaryItems: ReportSummaryItem[] = [
    { label: t.summaryIndex, value: `${Math.round(c.wellbeingIndex)}/100`, tone: c.wellbeingIndex >= 70 ? "good" : "warn" },
    { label: t.summaryStress, value: stressLabel, tone: c.stressScore >= 70 ? "good" : "warn" },
    { label: t.summaryMeaning, value: meanLabel, tone: "info" },
  ];
  const rows = [
    { label: t.stressRaw, value: String(Math.round(c.stressRaw)), benchmark: stressLabel },
    { label: t.satisfactionRaw, value: String(Math.round(c.satisfactionRaw)), benchmark: satLabel },
    { label: t.meaningRaw, value: String(Math.round(c.meaningRaw)), benchmark: meanLabel },
    { label: t.emotionRaw, value: String(Math.round(c.emotionalBalance)), benchmark: emoLabel },
  ];
  const actions = [
    c.stressScore < 60 ? (zhMode ? "每天固定 30 分钟无屏幕恢复时间，并把压力源分成“能控制/不能控制”两类。" : "Protect 30 minutes of screen-free recovery daily and split stressors into controllable vs not.") : null,
    c.satisfactionScore < 60 ? (zhMode ? "记录一周时间去向，找出占用精力但回报低的活动，并删除一件。" : "Log a week of time use, find low-return activities, and remove one.") : null,
    c.meaningScore < 60 ? (zhMode ? "写一段“什么让我觉得有意义”，并把它拆成一个本周可做的小行动。" : "Write what makes life meaningful to you, then turn it into one small action this week.") : null,
    c.emotionalBalance < 60 ? (zhMode ? "每天用两行记录情绪和触发点，连续 7 天后再看模式。" : "Track mood and triggers in two lines daily for 7 days, then review the pattern.") : null,
  ].filter(Boolean) as string[];

  const pillars = [
    { label: t.stress, score: c.stressScore, color: "bg-emerald-500" },
    { label: t.satisfaction, score: c.satisfactionScore, color: "bg-sky-500" },
    { label: t.meaning, score: c.meaningScore, color: "bg-violet-500" },
    { label: t.emotion, score: c.emotionalBalance, color: "bg-rose-500" },
  ];

  return (
    <div className="min-h-screen bg-navy-950 text-white">
      <AppHeader showUser backTo="/dashboard" backLabel={t.dashboard} />
      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8 animate-fade-in">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-8">
          <div><h1 className="text-2xl font-semibold mb-1">{t.title}</h1><p className="text-sm text-slate-400">{t.subtitle}</p></div>
          <div className="flex items-center gap-3">
            <button onClick={() => window.print()} className="no-print inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-md bg-slate-500/10 text-slate-400 border border-slate-500/20 hover:bg-slate-500/20 transition-colors"><Printer className="w-3.5 h-3.5" />{t.print}</button>
            <Link href="/report/wellbeing/history" className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-md bg-slate-500/10 text-slate-400 border border-slate-500/20 hover:bg-slate-500/20 transition-colors"><History className="w-3.5 h-3.5" />{t.history}</Link>
            <Link href="/assessment/wellbeing" className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-md bg-rose-500/10 text-rose-400 border border-rose-500/20 hover:bg-rose-500/20 transition-colors"><RotateCcw className="w-3.5 h-3.5" />{t.retake}</Link>
          </div>
        </div>

        <ReportSummary title={t.summaryTitle} items={summaryItems} note={t.summaryNote} />

        {data.quality && data.quality.warnings.length > 0 && (
          <div className="mb-8 rounded-xl border border-amber-500/25 bg-amber-500/10 p-4">
            <div className="flex items-center gap-2 mb-1">
              <AlertTriangle className="w-4 h-4 text-amber-400" />
              <h2 className="text-xs font-semibold text-amber-400">{t.qualityTitle}</h2>
            </div>
            <ul className="space-y-1">
              {data.quality.warnings.map((w, i) => (
                <li key={i} className="text-xs text-amber-300/80 leading-relaxed">{zhMode ? translateWarning(w) : w}</li>
              ))}
            </ul>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-8">
          <div className="rounded-2xl border border-rose-500/25 bg-gradient-to-br from-rose-500/10 to-transparent p-6">
            <div className="flex items-center gap-2 mb-3"><Heart className="w-4 h-4 text-rose-400" /><p className="text-xs text-slate-400">{t.indexTitle}</p></div>
            <p className="text-5xl font-bold text-rose-400">{Math.round(c.wellbeingIndex)}</p>
            <div className="h-2 bg-navy-850/50 rounded-full overflow-hidden mt-4"><div className="h-full bg-rose-500 rounded-full" style={{ width: c.wellbeingIndex + "%" }} /></div>
          </div>
          <div className="lg:col-span-2 grid grid-cols-2 gap-3">
            {pillars.map((p) => (
              <div key={p.label} className="rounded-xl mq-surface p-4">
                <div className="flex items-center justify-between mb-2"><p className="text-xs font-medium">{p.label}</p><span className="text-xs font-mono text-slate-300">{Math.round(p.score)}</span></div>
                <div className="h-1.5 bg-navy-850/50 rounded-full overflow-hidden"><div className={"h-full rounded-full " + p.color} style={{ width: p.score + "%" }} /></div>
              </div>
            ))}
          </div>
        </div>

        <section className="mb-8">
          <div className="flex items-center gap-2 mb-4"><Sparkles className="w-4 h-4 text-rose-400" /><h2 className="text-sm font-semibold">{t.referenceTitle}</h2></div>
          <div className="overflow-x-auto rounded-xl border border-navy-800/50">
            <table className="w-full text-xs">
              <thead><tr className="bg-navy-900/80 text-slate-500"><th className="text-left px-4 py-3 font-medium">{t.metric}</th><th className="text-left px-4 py-3 font-medium">{t.value}</th><th className="text-left px-4 py-3 font-medium">{t.benchmark}</th></tr></thead>
              <tbody>{rows.map((r) => (
                <tr key={r.label} className="border-t border-navy-800/50 bg-navy-900/50"><td className="px-4 py-3 text-slate-300">{r.label}</td><td className="px-4 py-3 text-slate-200 font-mono">{r.value}</td><td className="px-4 py-3 text-slate-400">{r.benchmark}</td></tr>
              ))}</tbody>
            </table>
          </div>
        </section>

        {actions.length > 0 && (
          <section className="mb-8">
            <h2 className="text-sm font-semibold mb-4">{t.actionsTitle}</h2>
            <div className="space-y-2">{actions.map((a, i) => (
              <div key={i} className="flex items-start gap-3 p-4 rounded-xl mq-surface">
                <span className="w-6 h-6 rounded-lg bg-rose-500/15 text-rose-400 text-[10px] font-bold flex items-center justify-center shrink-0">{i + 1}</span>
                <p className="text-xs text-slate-300 leading-relaxed">{a}</p>
              </div>
            ))}</div>
          </section>
        )}

        <AssessmentInfoSection info={WELLBEING_INFO} />
      </main>
    </div>
  );
}
