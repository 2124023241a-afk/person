"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import AppHeader from "@/components/app-header";
import AssessmentInfoSection from "@/components/assessment-info-section";
import QualityWarning from "@/components/quality-warning";
import ReportSummary, { ReportSummaryItem } from "@/components/report-summary";
import { DECISION_INFO } from "@/lib/assessment-info";
import { useI18n } from "@/lib/i18n";
import { DecisionLatestData } from "@/lib/api-types";
import { History, Printer, RotateCcw, Scale, Sparkles, Timer } from "lucide-react";

const zh = {
  dashboard: "返回",
  title: "决策校准与时间偏好报告",
  subtitle: "判断风格与长期偏好",
  print: "打印",
  history: "历史",
  retake: "重测",
  indexTitle: "决策质量指数",
  accuracy: "准确率",
  calibration: "校准度",
  overconfidence: "过度自信",
  timePreference: "长期偏好",
  overLow: "校准良好",
  overHigh: "偏乐观",
  patient: "更偏向长期回报",
  impatient: "更偏向即时回报",
  balanced: "时间偏好平衡",
  summaryTitle: "执行摘要",
  summaryAccuracy: "准确率",
  summaryCalibration: "校准度",
  summaryTime: "时间偏好",
  summaryNote: "校准度低说明自信与真实水平差距大，长期项目前先做概率预判练习。",
  noAssessment: "未找到评估记录。",
  takeAssessment: "去做评估",
};

const en: typeof zh = {
  dashboard: "Dashboard",
  title: "Decision Calibration & Time Preference Report",
  subtitle: "Judgment style and long-term preference",
  print: "Print",
  history: "History",
  retake: "Retake",
  indexTitle: "Decision Quality Index",
  accuracy: "Accuracy",
  calibration: "Calibration",
  overconfidence: "Overconfidence",
  timePreference: "Long-Term Preference",
  overLow: "Well calibrated",
  overHigh: "Optimistically biased",
  patient: "Prefers delayed rewards",
  impatient: "Prefers immediate rewards",
  balanced: "Balanced time preference",
  summaryTitle: "Executive Summary",
  summaryAccuracy: "Accuracy",
  summaryCalibration: "Calibration",
  summaryTime: "Time Preference",
  summaryNote: "Low calibration means confidence and real performance diverge; practice probability judgments before long projects.",
  noAssessment: "No assessment found.",
  takeAssessment: "Take the assessment",
};

export default function DecisionReport() {
  const t = useI18n(zh, en);
  const [data, setData] = useState<DecisionLatestData | { error: string } | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/assessment/decision/latest").then((r) => r.json()).then((d) => {
      setData(d);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  if (loading) return <div className="min-h-screen bg-navy-950 flex items-center justify-center"><div className="w-5 h-5 border-2 border-violet-500 border-t-transparent rounded-full animate-spin" /></div>;

  if (!data || "error" in data) {
    return <div className="min-h-screen bg-navy-950 text-white"><AppHeader showUser backTo="/dashboard" backLabel={t.dashboard} /><div className="flex items-center justify-center" style={{ minHeight: "calc(100vh - 56px)" }}><div className="text-center"><p className="text-slate-400 mb-4">{data?.error || t.noAssessment}</p><Link href="/assessment/decision" className="text-violet-400 hover:text-violet-300">{t.takeAssessment}</Link></div></div></div>;
  }

  const c = data.current;
  const timeLabel = c.timePreferenceScore >= 70 ? t.patient : c.timePreferenceScore <= 30 ? t.impatient : t.balanced;
  const summaryItems: ReportSummaryItem[] = [
    { label: t.summaryAccuracy, value: `${Math.round(c.accuracy)}%`, tone: c.accuracy >= 70 ? "good" : "warn" },
    { label: t.summaryCalibration, value: `${Math.round(c.calibrationScore)}/100`, tone: c.calibrationScore >= 70 ? "good" : "warn" },
    { label: t.summaryTime, value: timeLabel, tone: "info" },
  ];

  return (
    <div className="min-h-screen bg-navy-950 text-white">
      <AppHeader showUser backTo="/dashboard" backLabel={t.dashboard} />
      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8 animate-fade-in">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-8">
          <div><h1 className="text-2xl font-semibold mb-1">{t.title}</h1><p className="text-sm text-slate-400">{t.subtitle}</p></div>
          <div className="flex items-center gap-3">
            <button onClick={() => window.print()} className="no-print inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-md bg-slate-500/10 text-slate-400 border border-slate-500/20 hover:bg-slate-500/20 transition-colors"><Printer className="w-3.5 h-3.5" />{t.print}</button>
            <Link href="/report/decision/history" className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-md bg-slate-500/10 text-slate-400 border border-slate-500/20 hover:bg-slate-500/20 transition-colors"><History className="w-3.5 h-3.5" />{t.history}</Link>
            <Link href="/assessment/decision" className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-md bg-violet-500/10 text-violet-400 border border-violet-500/20 hover:bg-violet-500/20 transition-colors"><RotateCcw className="w-3.5 h-3.5" />{t.retake}</Link>
          </div>
        </div>

        <QualityWarning warnings={data.quality?.warnings || []} />

        <ReportSummary title={t.summaryTitle} items={summaryItems} note={t.summaryNote} />

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-8">
          <div className="rounded-2xl border border-violet-500/25 bg-violet-500/5 p-5">
            <div className="flex items-center gap-2 mb-3"><Sparkles className="w-4 h-4 text-violet-400" /><p className="text-[10px] text-slate-500">{t.indexTitle}</p></div>
            <p className="text-4xl font-bold text-violet-400">{Math.round(c.decisionIndex)}</p>
            <div className="h-1.5 bg-navy-850/50 rounded-full overflow-hidden mt-3"><div className="h-full bg-violet-500 rounded-full" style={{ width: c.decisionIndex + "%" }} /></div>
          </div>
          <div className="rounded-2xl mq-surface p-5">
            <div className="flex items-center gap-2 mb-3"><Scale className="w-4 h-4 text-emerald-400" /><p className="text-[10px] text-slate-500">{t.accuracy}</p></div>
            <p className="text-3xl font-bold text-emerald-400">{Math.round(c.accuracy)}%</p>
            <p className="text-[10px] text-slate-500 mt-2">{c.correct}/{c.total}</p>
          </div>
          <div className="rounded-2xl mq-surface p-5">
            <div className="flex items-center gap-2 mb-3"><Scale className="w-4 h-4 text-sky-400" /><p className="text-[10px] text-slate-500">{t.calibration}</p></div>
            <p className="text-3xl font-bold text-sky-400">{Math.round(c.calibrationScore)}</p>
            <p className="text-[10px] text-slate-500 mt-2">{t.overconfidence}: {c.overconfidence >= 0 ? "+" : ""}{Math.round(c.overconfidence)}</p>
          </div>
          <div className="rounded-2xl mq-surface p-5">
            <div className="flex items-center gap-2 mb-3"><Timer className="w-4 h-4 text-amber-400" /><p className="text-[10px] text-slate-500">{t.timePreference}</p></div>
            <p className="text-3xl font-bold text-amber-400">{Math.round(c.timePreferenceScore)}%</p>
            <p className="text-[10px] text-slate-500 mt-2">{timeLabel}</p>
          </div>
        </div>

        <AssessmentInfoSection info={DECISION_INFO} />
      </main>
    </div>
  );
}
