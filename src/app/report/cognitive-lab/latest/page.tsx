"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import AppHeader from "@/components/app-header";
import AssessmentInfoSection from "@/components/assessment-info-section";
import ReportSummary, { ReportSummaryItem } from "@/components/report-summary";
import { COGNITIVE_LAB_INFO } from "@/lib/assessment-info";
import { useI18n } from "@/lib/i18n";
import { CognitiveLabLatestData } from "@/lib/api-types";
import { Brain, History, Printer, RotateCcw, Sparkles } from "lucide-react";

const zh = {
  dashboard: "返回",
  title: "认知实验室报告",
  subtitle: "执行控制、持续注意与抽象推理",
  print: "打印",
  history: "历史",
  retake: "重测",
  overallTitle: "综合表现",
  stroopTitle: "Stroop 执行控制",
  stroopDesc: "准确率与反应速度的综合。",
  sartTitle: "SART 持续注意",
  sartDesc: "误报与漏报越低越好。",
  reasonTitle: "抽象推理",
  reasonDesc: "序列推理准确率与用时。",
  accuracy: "准确率",
  commission: "误报",
  omission: "漏报",
  summaryTitle: "执行摘要",
  summaryOverall: "综合表现",
  summaryStroop: "执行控制",
  summarySart: "持续注意",
  summaryNote: "结果受疲劳与注意力影响，建议隔几天重测看趋势。",
  noAssessment: "未找到评估记录。",
  takeAssessment: "去做任务",
};

const en: typeof zh = {
  dashboard: "Dashboard",
  title: "Cognitive Lab Report",
  subtitle: "Executive control, sustained attention, and abstract reasoning",
  print: "Print",
  history: "History",
  retake: "Retake",
  overallTitle: "Overall Performance",
  stroopTitle: "Stroop Executive Control",
  stroopDesc: "Combines accuracy and response speed.",
  sartTitle: "SART Sustained Attention",
  sartDesc: "Fewer false alarms and misses is better.",
  reasonTitle: "Abstract Reasoning",
  reasonDesc: "Sequence accuracy and time.",
  accuracy: "Accuracy",
  commission: "False alarms",
  omission: "Misses",
  summaryTitle: "Executive Summary",
  summaryOverall: "Overall",
  summaryStroop: "Executive control",
  summarySart: "Sustained attention",
  summaryNote: "Results vary with fatigue and focus; retake in a few days to see trends.",
  noAssessment: "No assessment found.",
  takeAssessment: "Take the tasks",
};

const ja: typeof zh = {
  dashboard: "ダッシュボード",
  title: "認知ラボレポート",
  subtitle: "実行制御・持続的注意・抽象推理",
  print: "印刷",
  history: "履歴",
  retake: "再受験",
  overallTitle: "総合パフォーマンス",
  stroopTitle: "Stroop 実行制御",
  stroopDesc: "正確さと反応速度の総合。",
  sartTitle: "SART 持続的注意",
  sartDesc: "誤反応と見逃しが少ないほど良い。",
  reasonTitle: "抽象推理",
  reasonDesc: "数列推理の正確さと時間。",
  accuracy: "正確率",
  commission: "誤反応",
  omission: "見逃し",
  summaryTitle: "エグゼクティブサマリー",
  summaryOverall: "総合",
  summaryStroop: "実行制御",
  summarySart: "持続的注意",
  summaryNote: "結果は疲労や集中度に左右されます。数日おいて再受験して傾向を見てください。",
  noAssessment: "評価が見つかりませんでした。",
  takeAssessment: "タスクを受ける",
};

export default function CognitiveLabReport() {
  const t = useI18n(zh, en, ja);
  const [data, setData] = useState<CognitiveLabLatestData | { error: string } | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/assessment/cognitive-lab/latest").then((r) => r.json()).then((d) => {
      setData(d);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  if (loading) return <div className="min-h-screen bg-navy-950 flex items-center justify-center"><div className="w-5 h-5 border-2 border-cyan-500 border-t-transparent rounded-full animate-spin" /></div>;

  if (!data || "error" in data) {
    return <div className="min-h-screen bg-navy-950 text-white"><AppHeader showUser backTo="/dashboard" backLabel={t.dashboard} /><div className="flex items-center justify-center" style={{ minHeight: "calc(100vh - 56px)" }}><div className="text-center"><p className="text-slate-400 mb-4">{data?.error || t.noAssessment}</p><Link href="/assessment/cognitive-lab" className="text-cyan-400 hover:text-cyan-300">{t.takeAssessment}</Link></div></div></div>;
  }

  const c = data.current;
  const summaryItems: ReportSummaryItem[] = [
    { label: t.summaryOverall, value: `${Math.round(c.overallScore)}/100`, tone: c.overallScore >= 70 ? "good" : "warn" },
    { label: t.summaryStroop, value: `${Math.round(c.stroopScore)}`, tone: c.stroopScore >= 70 ? "good" : "info" },
    { label: t.summarySart, value: `${Math.round(c.sartScore)}`, tone: c.sartScore >= 70 ? "good" : "warn" },
  ];
  const panels = [
    { title: t.stroopTitle, desc: t.stroopDesc, score: c.stroopScore, sub: `${t.accuracy} ${Math.round(c.stroopAccuracy)}%`, accent: "text-violet-400 bg-violet-500/15", bar: "bg-violet-500" },
    { title: t.sartTitle, desc: t.sartDesc, score: c.sartScore, sub: `${t.commission} ${c.sartCommission} · ${t.omission} ${c.sartOmission}`, accent: "text-amber-400 bg-amber-500/15", bar: "bg-amber-500" },
    { title: t.reasonTitle, desc: t.reasonDesc, score: c.reasoningScore, sub: `${t.accuracy} ${Math.round(c.reasoningAccuracy)}%`, accent: "text-cyan-400 bg-cyan-500/15", bar: "bg-cyan-500" },
  ];

  return (
    <div className="min-h-screen bg-navy-950 text-white">
      <AppHeader showUser backTo="/dashboard" backLabel={t.dashboard} />
      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-8">
          <div><h1 className="text-2xl font-semibold mb-1">{t.title}</h1><p className="text-sm text-slate-400">{t.subtitle}</p></div>
          <div className="flex flex-wrap items-center gap-3">
            <button onClick={() => window.print()} className="no-print inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-md bg-slate-500/10 text-slate-400 border border-slate-500/20 hover:bg-slate-500/20 transition-colors"><Printer className="w-3.5 h-3.5" />{t.print}</button>
            <Link href="/report/cognitive-lab/history" className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-md bg-slate-500/10 text-slate-400 border border-slate-500/20 hover:bg-slate-500/20 transition-colors"><History className="w-3.5 h-3.5" />{t.history}</Link>
            <Link href="/assessment/cognitive-lab" className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-md bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 hover:bg-cyan-500/20 transition-colors"><RotateCcw className="w-3.5 h-3.5" />{t.retake}</Link>
          </div>
        </div>

        <ReportSummary title={t.summaryTitle} items={summaryItems} note={t.summaryNote} />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-8">
          <div className="rounded-2xl border border-cyan-500/25 bg-gradient-to-br from-cyan-500/10 to-transparent p-6">
            <div className="flex items-center gap-2 mb-3"><Brain className="w-4 h-4 text-cyan-400" /><p className="text-xs text-slate-400">{t.overallTitle}</p></div>
            <p className="text-5xl font-bold text-cyan-400">{Math.round(c.overallScore)}</p>
            <div className="h-2 bg-navy-850/50 rounded-full overflow-hidden mt-4"><div className="h-full bg-cyan-500 rounded-full" style={{ width: c.overallScore + "%" }} /></div>
          </div>
          <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-3 gap-3">
            {panels.map((p) => (
              <div key={p.title} className="rounded-xl mq-surface p-4">
                <div className={"w-8 h-8 rounded-lg flex items-center justify-center mb-3 " + p.accent}><Sparkles className="w-4 h-4" /></div>
                <p className="text-sm font-semibold mb-1">{p.title}</p>
                <p className="text-[10px] text-slate-500 mb-3">{p.desc}</p>
                <p className="text-2xl font-bold text-slate-100">{Math.round(p.score)}</p>
                <div className="h-1.5 bg-navy-850/50 rounded-full overflow-hidden mt-2"><div className={"h-full rounded-full " + p.bar} style={{ width: p.score + "%" }} /></div>
                <p className="text-[10px] text-slate-500 mt-2">{p.sub}</p>
              </div>
            ))}
          </div>
        </div>

        <AssessmentInfoSection info={COGNITIVE_LAB_INFO} />
      </main>
    </div>
  );
}
