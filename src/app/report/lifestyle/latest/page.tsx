"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import AppHeader from "@/components/app-header";
import AssessmentInfoSection from "@/components/assessment-info-section";
import AddGoalButton from "@/components/add-goal-button";
import ReportSummary, { ReportSummaryItem } from "@/components/report-summary";
import { LIFESTYLE_INFO } from "@/lib/assessment-info";
import { useI18n } from "@/lib/i18n";
import { LifestyleLatestData } from "@/lib/api-types";
import { Activity, Gauge, Heart, History, Moon, Printer, RotateCcw, Sparkles } from "lucide-react";

const zh = {
  dashboard: "返回",
  title: "精力与生活方式报告",
  subtitle: "现实指标与公开参考标准",
  print: "打印",
  history: "历史",
  retake: "重新评估",
  energyTitle: "精力指数",
  energyDesc: "由睡眠、活动、恢复与负荷加权计算，0-100 分。",
  pillarsTitle: "四项量化维度",
  sleep: "睡眠",
  activity: "活动",
  recovery: "恢复",
  load: "负荷",
  referenceTitle: "现实参考指标",
  referenceNote: "对照 WHO 身体活动指南、国家睡眠基金会建议与久坐行为研究。",
  metric: "指标",
  value: "你的数值",
  benchmark: "参考结论",
  sleepHours: "平均睡眠",
  metMinutes: "每周活动量",
  steps: "每日步数",
  sedentary: "每日久坐",
  stressDays: "每周压力天数",
  workHours: "每周工作/学习",
  screenHours: "每日屏幕时间",
  hours: "小时",
  minutes: "分钟",
  stepsUnit: "步",
  daysUnit: "天",
  statusOk: "达标",
  statusNear: "接近",
  statusWarn: "偏高",
  statusHigh: "偏高",
  statusLow: "偏低",
  actionsTitle: "优先改进建议",
  noAssessment: "未找到评估记录。",
  takeAssessment: "去做评估",
  summaryTitle: "执行摘要",
  summaryEnergy: "精力指数",
  summarySleep: "睡眠",
  summaryActivity: "活动量",
  summaryImprove: "优先改进",
  summaryNote: "把优先改进建议加入你的成长目标，下周重测时对比变化。",
};

const en: typeof zh = {
  dashboard: "Dashboard",
  title: "Energy & Lifestyle Report",
  subtitle: "Real-world metrics vs public reference standards",
  print: "Print",
  history: "History",
  retake: "Re-assess",
  energyTitle: "Energy Index",
  energyDesc: "Weighted from sleep, activity, recovery, and load on a 0-100 scale.",
  pillarsTitle: "Four Quantitative Dimensions",
  sleep: "Sleep",
  activity: "Activity",
  recovery: "Recovery",
  load: "Load",
  referenceTitle: "Real-World Reference Metrics",
  referenceNote: "Compared against WHO physical activity guidelines, National Sleep Foundation recommendations, and sedentary behavior research.",
  metric: "Metric",
  value: "Your value",
  benchmark: "Reference",
  sleepHours: "Average sleep",
  metMinutes: "Weekly activity",
  steps: "Daily steps",
  sedentary: "Daily sedentary time",
  stressDays: "Stressful days / week",
  workHours: "Work / study hours",
  screenHours: "Daily screen time",
  hours: "h",
  minutes: "min",
  stepsUnit: "steps",
  daysUnit: "days",
  statusOk: "On target",
  statusNear: "Near target",
  statusWarn: "Elevated",
  statusHigh: "Elevated",
  statusLow: "Below",
  actionsTitle: "Priority Improvements",
  noAssessment: "No assessment found.",
  takeAssessment: "Take the assessment",
  summaryTitle: "Executive Summary",
  summaryEnergy: "Energy Index",
  summarySleep: "Sleep",
  summaryActivity: "Activity",
  summaryImprove: "Top Improvement",
  summaryNote: "Add the priority improvement to your goals and re-assess next week to compare the change.",
};

const pillarMeta = [
  { key: "sleep", scoreKey: "sleepScore", icon: <Moon className="w-4 h-4" />, accent: "text-indigo-400 bg-indigo-500/15", bar: "bg-indigo-500" },
  { key: "activity", scoreKey: "activityScore", icon: <Activity className="w-4 h-4" />, accent: "text-emerald-400 bg-emerald-500/15", bar: "bg-emerald-500" },
  { key: "recovery", scoreKey: "recoveryScore", icon: <Heart className="w-4 h-4" />, accent: "text-pink-400 bg-pink-500/15", bar: "bg-pink-500" },
  { key: "load", scoreKey: "loadScore", icon: <Gauge className="w-4 h-4" />, accent: "text-amber-400 bg-amber-500/15", bar: "bg-amber-500" },
] as const;

export default function LifestyleReport() {
  const t = useI18n(zh, en);
  const zhMode = t === zh;
  const [data, setData] = useState<LifestyleLatestData | { error: string } | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/assessment/lifestyle/latest").then((r) => r.json()).then((d) => {
      setData(d);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  if (loading) return <div className="min-h-screen bg-navy-950 flex items-center justify-center"><div className="w-5 h-5 border-2 border-sky-500 border-t-transparent rounded-full animate-spin" /></div>;

  if (!data || "error" in data) {
    return <div className="min-h-screen bg-navy-950 text-white"><AppHeader showUser backTo="/dashboard" backLabel={t.dashboard} /><div className="flex items-center justify-center" style={{ minHeight: "calc(100vh - 56px)" }}><div className="text-center"><p className="text-slate-400 mb-4">{data?.error || t.noAssessment}</p><Link href="/assessment/lifestyle" className="text-sky-400 hover:text-sky-300">{t.takeAssessment}</Link></div></div></div>;
  }

  const c = data.current;
  const rows = [
    { label: t.sleepHours, value: `${c.sleepHours} ${t.hours}`, status: c.sleepHours < 7 ? "low" : c.sleepHours > 9 ? "high" : "ok" },
    { label: t.metMinutes, value: `${c.metMinutes} ${t.minutes}`, status: c.metMinutes >= 600 ? "ok" : c.metMinutes >= 300 ? "near" : "low" },
    { label: t.steps, value: `${c.stepsPerDay} ${t.stepsUnit}`, status: c.stepsPerDay >= 10000 ? "high" : c.stepsPerDay >= 7000 ? "ok" : "low" },
    { label: t.sedentary, value: `${c.sedentaryHours} ${t.hours}`, status: c.sedentaryHours >= 10 ? "high" : c.sedentaryHours >= 8 ? "warn" : "ok" },
    { label: t.stressDays, value: `${c.stressDays} ${t.daysUnit}`, status: c.stressDays >= 5 ? "high" : c.stressDays >= 4 ? "warn" : "ok" },
    { label: t.workHours, value: `${c.workHours} ${t.hours}`, status: c.workHours > 50 ? "high" : c.workHours > 45 ? "warn" : "ok" },
    { label: t.screenHours, value: `${c.screenHours} ${t.hours}`, status: c.screenHours >= 10 ? "high" : c.screenHours >= 8 ? "warn" : "ok" },
  ];
  const statusLabel = (s: string) => s === "ok" ? t.statusOk : s === "near" ? t.statusNear : s === "warn" ? t.statusWarn : s === "high" ? t.statusHigh : t.statusLow;
  const statusColor = (s: string) => s === "ok" ? "text-emerald-400 border-emerald-500/25 bg-emerald-500/10" : s === "near" ? "text-amber-400 border-amber-500/25 bg-amber-500/10" : "text-red-400 border-red-500/25 bg-red-500/10";

  const sorted = [...pillarMeta].sort((a, b) => (c[a.scoreKey] || 0) - (c[b.scoreKey] || 0));
  const actions = sorted.slice(0, 2).map((p) => {
    if (p.key === "sleep") return zhMode ? "固定起床时间，睡前 30 分钟放下屏幕，目标是连续一周平均睡眠 7-9 小时。" : "Fix your wake-up time and put screens away 30 minutes before bed; aim for 7-9 hours on average for a week.";
    if (p.key === "activity") return zhMode ? "本周增加 3 次 30 分钟快走或 2 次 25 分钟高强度运动，并把单次久坐控制在 60 分钟内。" : "Add three 30-minute brisk walks or two 25-minute vigorous sessions this week, and stand up every 60 minutes.";
    if (p.key === "recovery") return zhMode ? "每天安排 2 次 10 分钟休息，压力大的日子写 3 行简短复盘，把恢复当成任务。" : "Schedule two 10-minute breaks daily; on high-stress days write a three-line debrief and treat recovery as a task.";
    return zhMode ? "把每周工作/学习控制在 50 小时内，睡前 2 小时不再看工作消息，屏幕时间每天减少 30 分钟。" : "Keep work or study under 50 hours a week, stop checking work messages 2 hours before bed, and cut 30 minutes of daily screen time.";
  });
  const diff = (key: "sleepScore" | "activityScore" | "recoveryScore" | "loadScore" | "energyIndex") =>
    data.previous ? Math.round(c[key] - (data.previous[key] as number)) : null;
  const summaryItems: ReportSummaryItem[] = [
    { label: t.summaryEnergy, value: `${Math.round(c.energyIndex)}/100`, tone: c.energyIndex >= 70 ? "good" : c.energyIndex >= 45 ? "info" : "warn" },
    { label: t.summarySleep, value: `${c.sleepHours}h · ${Math.round(c.sleepScore)}`, tone: c.sleepScore >= 70 ? "good" : c.sleepScore >= 45 ? "info" : "warn" },
    { label: t.summaryActivity, value: `${c.metMinutes} MET-min · ${Math.round(c.activityScore)}`, tone: c.activityScore >= 70 ? "good" : c.activityScore >= 45 ? "info" : "warn" },
    { label: t.summaryImprove, value: actions[0] || "—", tone: "info" },
  ];

  return (
    <div className="min-h-screen bg-navy-950 text-white">
      <AppHeader showUser backTo="/dashboard" backLabel={t.dashboard} />
      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8 animate-fade-in">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-8">
          <div><h1 className="text-2xl font-semibold mb-1">{t.title}</h1><p className="text-sm text-slate-400">{t.subtitle}</p></div>
          <div className="flex items-center gap-3">
            <button onClick={() => window.print()} className="no-print inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-md bg-slate-500/10 text-slate-400 border border-slate-500/20 hover:bg-slate-500/20 transition-colors"><Printer className="w-3.5 h-3.5" />{t.print}</button>
            <Link href="/report/lifestyle/history" className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-md bg-slate-500/10 text-slate-400 border border-slate-500/20 hover:bg-slate-500/20 transition-colors"><History className="w-3.5 h-3.5" />{t.history}</Link>
            <Link href="/assessment/lifestyle" className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-md bg-sky-500/10 text-sky-400 border border-sky-500/20 hover:bg-sky-500/20 transition-colors"><RotateCcw className="w-3.5 h-3.5" />{t.retake}</Link>
          </div>
        </div>

        <ReportSummary title={t.summaryTitle} items={summaryItems} note={t.summaryNote} />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-10">
          <div className="bg-navy-900/80 border border-sky-500/25 rounded-xl p-6">
            <p className="text-xs text-slate-400 uppercase tracking-wider mb-3">{t.energyTitle}</p>
            <div className="flex items-end gap-3 mb-3">
              <p className="text-5xl font-bold text-sky-400">{Math.round(c.energyIndex)}</p>
              {diff("energyIndex") !== null && (
                <span className={"text-xs font-mono mb-1.5 " + ((diff("energyIndex") || 0) >= 0 ? "text-emerald-400" : "text-red-400")}>
                  {(diff("energyIndex") || 0) >= 0 ? "+" : ""}{diff("energyIndex")}
                </span>
              )}
            </div>
            <div className="h-2.5 bg-navy-850/50 rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-sky-500 to-emerald-400 rounded-full" style={{ width: c.energyIndex + "%" }} />
            </div>
            <p className="text-[10px] text-slate-500 mt-3">{t.energyDesc}</p>
          </div>
          <div className="lg:col-span-2 grid grid-cols-2 gap-3">
            {pillarMeta.map((p) => (
              <div key={p.key} className="p-4 rounded-xl mq-surface">
                <div className="flex items-center gap-2 mb-3">
                  <div className={"w-8 h-8 rounded-lg flex items-center justify-center " + p.accent}>{p.icon}</div>
                  <span className="text-sm font-semibold">{t[p.key]}</span>
                  <span className="ml-auto flex items-center gap-1.5">
                    <span className="text-xs font-mono text-slate-300">{Math.round(c[p.scoreKey] || 0)}</span>
                    {diff(p.scoreKey as "sleepScore") !== null && (
                      <span className={"text-[10px] font-mono " + ((diff(p.scoreKey as "sleepScore") || 0) >= 0 ? "text-emerald-400" : "text-red-400")}>
                        {(diff(p.scoreKey as "sleepScore") || 0) >= 0 ? "+" : ""}{diff(p.scoreKey as "sleepScore")}
                      </span>
                    )}
                  </span>
                </div>
                <div className="h-1.5 bg-navy-850/50 rounded-full overflow-hidden">
                  <div className={"h-full rounded-full " + p.bar} style={{ width: (c[p.scoreKey] || 0) + "%" }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        <section className="mb-10">
          <div className="flex items-center gap-2 mb-1">
            <Sparkles className="w-4 h-4 text-sky-400" />
            <h2 className="text-sm font-semibold">{t.referenceTitle}</h2>
          </div>
          <p className="text-xs text-slate-500 mb-5">{t.referenceNote}</p>
          <div className="overflow-x-auto rounded-xl border border-navy-800/50">
            <table className="w-full text-xs">
              <thead>
                <tr className="bg-navy-900/80 text-slate-500">
                  <th className="text-left px-4 py-3 font-medium">{t.metric}</th>
                  <th className="text-left px-4 py-3 font-medium">{t.value}</th>
                  <th className="text-left px-4 py-3 font-medium">{t.benchmark}</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr key={row.label} className="border-t border-navy-800/50 bg-navy-900/50">
                    <td className="px-4 py-3 text-slate-300">{row.label}</td>
                    <td className="px-4 py-3 text-slate-200 font-mono">{row.value}</td>
                    <td className="px-4 py-3"><span className={"inline-flex items-center px-2 py-0.5 rounded-full border " + statusColor(row.status)}>{statusLabel(row.status)}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="mb-10">
          <h2 className="text-sm font-semibold mb-4">{t.actionsTitle}</h2>
          <div className="space-y-2">
            {actions.map((a, i) => (
              <div key={i} className="flex items-start gap-3 p-4 rounded-xl mq-surface">
                <span className="w-6 h-6 rounded-lg bg-sky-500/15 text-sky-400 text-[10px] font-bold flex items-center justify-center shrink-0">{i + 1}</span>
                <p className="flex-1 text-xs text-slate-300 leading-relaxed">{a}</p>
                <AddGoalButton title={a} className="shrink-0" />
              </div>
            ))}
          </div>
        </section>

        <AssessmentInfoSection info={LIFESTYLE_INFO} />
      </main>
    </div>
  );
}
