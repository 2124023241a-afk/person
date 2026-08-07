"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import AppHeader from "@/components/app-header";
import AssessmentInfoSection from "@/components/assessment-info-section";
import QualityWarning from "@/components/quality-warning";
import ReportSummary, { ReportSummaryItem } from "@/components/report-summary";
import { BRAIN_DOMINANCE_INFO } from "@/lib/assessment-info";
import { useI18n, useLang } from "@/lib/i18n";
import { BrainDominanceLatestData } from "@/lib/api-types";
import { BRAIN_TYPE_LABELS } from "@/lib/questions/brain-dominance-zh";
import { Brain, History, Printer, RotateCcw } from "lucide-react";

const zh = {
  dashboard: "返回",
  title: "左右脑优势风格报告",
  subtitle: "左脑 · 右脑 · 均衡",
  print: "打印",
  history: "历史",
  retake: "重测",
  summaryTitle: "执行摘要",
  summaryType: "你的风格",
  summaryLeft: "逻辑条理",
  summaryRight: "直觉创意",
  summaryNote: "这个结果描述你更自然的思维偏好，不代表大脑真的只用一侧工作。",
  leftDesc: "你偏好逻辑、顺序和细节，擅长拆解问题与执行计划。可以主动留出空间给灵感和开放式探索。",
  rightDesc: "你偏好直觉、画面和整体感，擅长联想与创意。可以练习把灵感收束成清晰可执行的步骤。",
  balancedDesc: "你在逻辑与直觉之间切换自如，既能结构化思考，也愿意拥抱新点子。",
  leftLabel: "左脑倾向",
  rightLabel: "右脑倾向",
  noAssessment: "未找到测试记录。",
  takeAssessment: "去做测试",
};

const en: typeof zh = {
  dashboard: "Dashboard",
  title: "Brain Dominance Report",
  subtitle: "Left · Right · Balanced",
  print: "Print",
  history: "History",
  retake: "Retake",
  summaryTitle: "Executive Summary",
  summaryType: "Your style",
  summaryLeft: "Logic & order",
  summaryRight: "Intuition & creativity",
  summaryNote: "This result describes your more natural thinking preference, not a claim that one side of your brain does all the work.",
  leftDesc: "You prefer logic, sequence, and detail. You excel at breaking problems down and executing plans. Leave room for intuition and open-ended exploration.",
  rightDesc: "You prefer intuition, imagery, and the big picture. You excel at association and creative ideas. Practice turning inspiration into clear steps.",
  balancedDesc: "You move easily between logic and intuition, thinking structurally while staying open to new ideas.",
  leftLabel: "Left tendency",
  rightLabel: "Right tendency",
  noAssessment: "No assessment found.",
  takeAssessment: "Take the test",
};

const ja: typeof zh = {
  dashboard: "ダッシュボード",
  title: "右脳・左脳スタイルレポート",
  subtitle: "左脳 · 右脳 · バランス",
  print: "印刷",
  history: "履歴",
  retake: "再受験",
  summaryTitle: "エグゼクティブサマリー",
  summaryType: "あなたのスタイル",
  summaryLeft: "論理と秩序",
  summaryRight: "直感と創造性",
  summaryNote: "この結果はより自然に感じる思考の選好を示すもので、片側の脳だけで働いているという主張ではありません。",
  leftDesc: "論理、順序、詳細を好み、問題の分解と計画の実行が得意です。直感や自由な探索の時間も意識的に作りましょう。",
  rightDesc: "直感、イメージ、全体像を好み、連想と創造的なアイデアが得意です。ひらめきを明確なステップに変える練習をしましょう。",
  balancedDesc: "論理と直感を自在に行き来し、構造的に考えながら新しいアイデアにも開かれています。",
  leftLabel: "左脳傾向",
  rightLabel: "右脳傾向",
  noAssessment: "テスト記録が見つかりませんでした。",
  takeAssessment: "テストを受ける",
};

export default function BrainDominanceReport() {
  const t = useI18n(zh, en, ja);
  const { lang } = useLang();
  const jaMode = lang === "ja";
  const zhMode = t === zh;
  const [data, setData] = useState<BrainDominanceLatestData | { error: string } | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/assessment/brain-dominance/latest").then((r) => r.json()).then((d) => { setData(d); setLoading(false); }).catch(() => setLoading(false));
  }, []);

  if (loading) return <div className="min-h-screen bg-navy-950 flex items-center justify-center"><div className="w-5 h-5 border-2 border-purple-500 border-t-transparent rounded-full animate-spin" /></div>;
  if (!data || "error" in data) {
    return <div className="min-h-screen bg-navy-950 text-white"><AppHeader showUser backTo="/dashboard" backLabel={t.dashboard} /><div className="flex items-center justify-center" style={{ minHeight: "calc(100vh - 56px)" }}><div className="text-center"><p className="text-slate-400 mb-4">{data?.error || t.noAssessment}</p><Link href="/assessment/brain-dominance" className="text-purple-400 hover:text-purple-300">{t.takeAssessment}</Link></div></div></div>;
  }

  const c = data.current;
  const label = BRAIN_TYPE_LABELS[c.type] || { en: c.type, zh: c.type, ja: c.type };
  const typeName = jaMode ? label.ja : zhMode ? label.zh : label.en;
  const desc = c.type === "left" ? t.leftDesc : c.type === "right" ? t.rightDesc : t.balancedDesc;
  const summaryItems: ReportSummaryItem[] = [
    { label: t.summaryType, value: typeName, tone: "good" },
    { label: t.summaryLeft, value: `${c.leftScore}%`, tone: "info" },
    { label: t.summaryRight, value: `${c.rightScore}%`, tone: "info" },
  ];

  return (
    <div className="min-h-screen bg-navy-950 text-white">
      <AppHeader showUser backTo="/dashboard" backLabel={t.dashboard} />
      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-8">
          <div><h1 className="text-2xl font-semibold mb-1">{t.title}</h1><p className="text-sm text-slate-400">{t.subtitle}</p></div>
          <div className="flex flex-wrap items-center gap-3">
            <button onClick={() => window.print()} className="no-print inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-md bg-slate-500/10 text-slate-400 border border-slate-500/20 hover:bg-slate-500/20 transition-colors"><Printer className="w-3.5 h-3.5" />{t.print}</button>
            <Link href="/report/brain-dominance/history" className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-md bg-slate-500/10 text-slate-400 border border-slate-500/20 hover:bg-slate-500/20 transition-colors"><History className="w-3.5 h-3.5" />{t.history}</Link>
            <Link href="/assessment/brain-dominance" className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-md bg-purple-500/10 text-purple-400 border border-purple-500/20 hover:bg-purple-500/20 transition-colors"><RotateCcw className="w-3.5 h-3.5" />{t.retake}</Link>
          </div>
        </div>

        <QualityWarning warnings={data.quality?.warnings || []} />

        <ReportSummary title={t.summaryTitle} items={summaryItems} note={t.summaryNote} />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-8">
          <div className="rounded-2xl border border-purple-500/25 bg-gradient-to-br from-purple-500/10 to-transparent p-6">
            <div className="flex items-center gap-2 mb-3"><Brain className="w-4 h-4 text-purple-400" /><p className="text-xs text-slate-400">{t.summaryType}</p></div>
            <p className="text-3xl font-bold text-purple-400 leading-snug break-words">{typeName}</p>
          </div>
          <div className="lg:col-span-2 rounded-2xl mq-surface p-6">
            <p className="text-sm text-slate-300 leading-relaxed mb-5">{desc}</p>
            <div className="space-y-3">
              <div><div className="flex items-center justify-between mb-1"><p className="text-xs text-slate-400">{t.leftLabel}</p><span className="text-xs font-mono text-slate-300">{c.leftScore}%</span></div><div className="h-1.5 bg-navy-850/50 rounded-full overflow-hidden"><div className="h-full bg-indigo-500 rounded-full" style={{ width: c.leftScore + "%" }} /></div></div>
              <div><div className="flex items-center justify-between mb-1"><p className="text-xs text-slate-400">{t.rightLabel}</p><span className="text-xs font-mono text-slate-300">{c.rightScore}%</span></div><div className="h-1.5 bg-navy-850/50 rounded-full overflow-hidden"><div className="h-full bg-purple-500 rounded-full" style={{ width: c.rightScore + "%" }} /></div></div>
            </div>
          </div>
        </div>

        <AssessmentInfoSection info={BRAIN_DOMINANCE_INFO} />
      </main>
    </div>
  );
}
