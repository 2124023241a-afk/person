"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import AppHeader from "@/components/app-header";
import AssessmentInfoSection from "@/components/assessment-info-section";
import QualityWarning from "@/components/quality-warning";
import ReportSummary, { ReportSummaryItem } from "@/components/report-summary";
import { CHRONOTYPE_INFO } from "@/lib/assessment-info";
import { useI18n, useLang } from "@/lib/i18n";
import { ChronotypeLatestData } from "@/lib/api-types";
import { CHRONOTYPE_LABELS } from "@/lib/questions/chronotype-zh";
import { History, Printer, RotateCcw, Sunrise } from "lucide-react";

const zh = {
  dashboard: "返回",
  title: "昼夜节律类型报告",
  subtitle: "清晨型 · 中间型 · 夜晚型",
  print: "打印",
  history: "历史",
  retake: "重测",
  summaryTitle: "执行摘要",
  summaryType: "你的类型",
  summaryScore: "晨型倾向得分",
  summaryNote: "得分越高越偏清晨型，越低越偏夜晚型；中间型在不同时段都能保持稳定。",
  morning: "清晨型",
  morningDesc: "你在早晨状态最好，适合把重要任务放在上午。夜晚需要主动安排休息与收尾。",
  intermediate: "中间型",
  intermediateDesc: "你的精力分布比较灵活，上午和下午都可以安排深度工作，只需避开你最困的时段。",
  evening: "夜晚型",
  eveningDesc: "你在傍晚和夜晚更清醒，创造性与专注高峰常在晚上。请同时守住基本的睡眠时长。",
  typeLabel: "你的类型",
  scoreLabel: "晨型倾向",
  noAssessment: "未找到测试记录。",
  takeAssessment: "去做测试",
};

const en: typeof zh = {
  dashboard: "Dashboard",
  title: "Chronotype Report",
  subtitle: "Morning · Intermediate · Evening",
  print: "Print",
  history: "History",
  retake: "Retake",
  summaryTitle: "Executive Summary",
  summaryType: "Your type",
  summaryScore: "Morningness score",
  summaryNote: "Higher scores lean morning; lower scores lean evening. Intermediate types stay flexible across the day.",
  morning: "Morning Type",
  morningDesc: "You are sharpest in the morning. Put important work early and protect a calm evening wind-down.",
  intermediate: "Intermediate Type",
  intermediateDesc: "Your energy is flexible. Schedule deep work in the morning or afternoon and avoid your lowest-energy window.",
  evening: "Evening Type",
  eveningDesc: "You are most alert in the evening. Your creative and focus peaks often arrive at night; still protect enough sleep.",
  typeLabel: "Your type",
  scoreLabel: "Morningness",
  noAssessment: "No assessment found.",
  takeAssessment: "Take the test",
};

const ja: typeof zh = {
  dashboard: "ダッシュボード",
  title: "クロノタイプレポート",
  subtitle: "朝型 · 中間型 · 夜型",
  print: "印刷",
  history: "履歴",
  retake: "再受験",
  summaryTitle: "エグゼクティブサマリー",
  summaryType: "あなたのタイプ",
  summaryScore: "朝型傾向スコア",
  summaryNote: "スコアが高いほど朝型、低いほど夜型です。中間型は一日を通して柔軟にエネルギーを保てます。",
  morning: "朝型",
  morningDesc: "午前中が最も調子が良いタイプです。重要な仕事は午前中に配置し、夜は落ち着いて過ごしましょう。",
  intermediate: "中間型",
  intermediateDesc: "エネルギー配分が柔軟です。午前か午後に深い仕事を入れ、最も眠気が強い時間帯を避けましょう。",
  evening: "夜型",
  eveningDesc: "夕方から夜にかけて最も冴えます。創造性や集中のピークは夜に来ることが多いため、睡眠時間はしっかり確保しましょう。",
  typeLabel: "あなたのタイプ",
  scoreLabel: "朝型傾向",
  noAssessment: "テスト記録が見つかりませんでした。",
  takeAssessment: "テストを受ける",
};

export default function ChronotypeReport() {
  const t = useI18n(zh, en, ja);
  const { lang } = useLang();
  const jaMode = lang === "ja";
  const zhMode = t === zh;
  const [data, setData] = useState<ChronotypeLatestData | { error: string } | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/assessment/chronotype/latest").then((r) => r.json()).then((d) => { setData(d); setLoading(false); }).catch(() => setLoading(false));
  }, []);

  if (loading) return <div className="min-h-screen bg-navy-950 flex items-center justify-center"><div className="w-5 h-5 border-2 border-amber-500 border-t-transparent rounded-full animate-spin" /></div>;
  if (!data || "error" in data) {
    return <div className="min-h-screen bg-navy-950 text-white"><AppHeader showUser backTo="/dashboard" backLabel={t.dashboard} /><div className="flex items-center justify-center" style={{ minHeight: "calc(100vh - 56px)" }}><div className="text-center"><p className="text-slate-400 mb-4">{data?.error || t.noAssessment}</p><Link href="/assessment/chronotype" className="text-amber-400 hover:text-amber-300">{t.takeAssessment}</Link></div></div></div>;
  }

  const c = data.current;
  const label = CHRONOTYPE_LABELS[c.type] || { en: c.type, zh: c.type, ja: c.type };
  const typeName = jaMode ? label.ja : zhMode ? label.zh : label.en;
  const desc = c.type === "morning" ? t.morningDesc : c.type === "intermediate" ? t.intermediateDesc : t.eveningDesc;
  const summaryItems: ReportSummaryItem[] = [
    { label: t.summaryType, value: typeName, tone: "good" },
    { label: t.summaryScore, value: `${c.score}/60`, tone: "info" },
  ];

  return (
    <div className="min-h-screen bg-navy-950 text-white">
      <AppHeader showUser backTo="/dashboard" backLabel={t.dashboard} />
      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-8">
          <div><h1 className="text-2xl font-semibold mb-1">{t.title}</h1><p className="text-sm text-slate-400">{t.subtitle}</p></div>
          <div className="flex flex-wrap items-center gap-3">
            <button onClick={() => window.print()} className="no-print inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-md bg-slate-500/10 text-slate-400 border border-slate-500/20 hover:bg-slate-500/20 transition-colors"><Printer className="w-3.5 h-3.5" />{t.print}</button>
            <Link href="/report/chronotype/history" className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-md bg-slate-500/10 text-slate-400 border border-slate-500/20 hover:bg-slate-500/20 transition-colors"><History className="w-3.5 h-3.5" />{t.history}</Link>
            <Link href="/assessment/chronotype" className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-md bg-amber-500/10 text-amber-400 border border-amber-500/20 hover:bg-amber-500/20 transition-colors"><RotateCcw className="w-3.5 h-3.5" />{t.retake}</Link>
          </div>
        </div>

        <QualityWarning warnings={data.quality?.warnings || []} />

        <ReportSummary title={t.summaryTitle} items={summaryItems} note={t.summaryNote} />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-8">
          <div className="rounded-2xl border border-amber-500/25 bg-gradient-to-br from-amber-500/10 to-transparent p-6">
            <div className="flex items-center gap-2 mb-3"><Sunrise className="w-4 h-4 text-amber-400" /><p className="text-xs text-slate-400">{t.typeLabel}</p></div>
            <p className="text-3xl font-bold text-amber-400 leading-snug break-words">{typeName}</p>
            <div className="h-2 bg-navy-850/50 rounded-full overflow-hidden mt-4"><div className="h-full bg-amber-500 rounded-full" style={{ width: ((c.score - 12) / 48) * 100 + "%" }} /></div>
            <p className="text-[10px] text-slate-500 mt-2">{t.scoreLabel}: {c.score}/60</p>
          </div>
          <div className="lg:col-span-2 rounded-2xl mq-surface p-6">
            <p className="text-sm text-slate-300 leading-relaxed">{desc}</p>
          </div>
        </div>

        <AssessmentInfoSection info={CHRONOTYPE_INFO} />
      </main>
    </div>
  );
}
