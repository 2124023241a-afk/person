"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import AppHeader from "@/components/app-header";
import AssessmentInfoSection from "@/components/assessment-info-section";
import ReportSummary, { ReportSummaryItem } from "@/components/report-summary";
import { CRITICAL_THINKING_INFO } from "@/lib/assessment-info";
import { useI18n } from "@/lib/i18n";
import { History, Lightbulb, Printer, RotateCcw, Scale } from "lucide-react";

interface CriticalThinkingCurrent {
  id: string;
  correct: number;
  total: number;
  overallScore: number;
  assumptions: number;
  deductions: number;
  inferences: number;
  arguments: number;
  createdAt: string;
  quality: string[] | null;
}

interface CriticalThinkingData {
  current: CriticalThinkingCurrent;
  previous: CriticalThinkingCurrent | null;
  totalAssessments: number;
}

const zh = {
  dashboard: "返回",
  title: "批判性思维报告",
  subtitle: "假设 · 演绎 · 推断 · 论证评估",
  print: "打印",
  history: "历史",
  retake: "重测",
  overall: "总体得分",
  assumptions: "识别假设",
  deductions: "逻辑演绎",
  inferences: "推断判断",
  arguments: "论证评估",
  summaryTitle: "执行摘要",
  summaryOverall: "总体",
  summaryWeakest: "最需提升",
  summaryNote: "批判性思维是可训练的：每次练习后回看错题，找出是跳步、过度推断还是被措辞带偏。",
  adviceTitle: "提升建议",
  adviceAssumptions: "练习先列出“结论成立必须预设什么”，再判断该预设是否合理。",
  adviceDeductions: "区分“必然推出”和“看起来合理”，只在结论被前提严格支持时选择 Follows。",
  adviceInferences: "面对部分数据时克制下结论，用“信息不足”代替猜测。",
  adviceArguments: "评估论证时先问“证据是否支持结论”，再问“是否以偏概全”。",
  noAssessment: "未找到测评记录。",
  takeAssessment: "去做测评",
  correctLabel: "正解",
  qualityNotice: "作答质量提示",
  referenceRange: "典型参考区间",
  referenceRangeDesc: "平台内常见总体得分约在 55-85 分；首次作答低于 70 分并不少见。",
};

const en: typeof zh = {
  dashboard: "Dashboard",
  title: "Critical Thinking Report",
  subtitle: "Assumptions · Deductions · Inferences · Arguments",
  print: "Print",
  history: "History",
  retake: "Retake",
  overall: "Overall Score",
  assumptions: "Recognizing Assumptions",
  deductions: "Deductions",
  inferences: "Inferences",
  arguments: "Argument Evaluation",
  summaryTitle: "Executive Summary",
  summaryOverall: "Overall",
  summaryWeakest: "Most room to grow",
  summaryNote: "Critical thinking is trainable: after each attempt, review wrong items and notice whether you skipped a step, over-inferred, or followed wording.",
  adviceTitle: "Improvement Advice",
  adviceAssumptions: "Practice listing what a conclusion must assume before judging whether the assumption is reasonable.",
  adviceDeductions: "Distinguish 'necessarily follows' from 'seems plausible'; choose Follows only when the premises strictly support it.",
  adviceInferences: "With partial data, resist conclusions and choose 'insufficient data' instead of guessing.",
  adviceArguments: "When evaluating an argument, ask whether the evidence supports the conclusion before asking whether it overgeneralizes.",
  noAssessment: "No assessment found.",
  takeAssessment: "Take the assessment",
  correctLabel: "correct",
  qualityNotice: "Response quality notice",
  referenceRange: "Typical reference range",
  referenceRangeDesc: "In-app overall scores commonly fall around 55-85; first attempts below 70 are not unusual.",
};

const ja: typeof zh = {
  dashboard: "戻る",
  title: "批判的思考レポート",
  subtitle: "前提 · 演繹 · 推論 · 論証評価",
  print: "印刷",
  history: "履歴",
  retake: "再受験",
  overall: "総合スコア",
  assumptions: "前提の認識",
  deductions: "演繹",
  inferences: "推論",
  arguments: "論証評価",
  summaryTitle: "エグゼクティブサマリー",
  summaryOverall: "総合",
  summaryWeakest: "改善余地が最も大きい項目",
  summaryNote: "批判的思考は訓練可能です。毎回の受験後に誤答を振り返り、飛ばしたステップ、過度な推論、表現に引きずられた点を確認しましょう。",
  adviceTitle: "改善アドバイス",
  adviceAssumptions: "結論が成立するために何を前提としなければならないかを先に列挙し、その前提が妥当か判断する練習をしましょう。",
  adviceDeductions: "「必然的に導かれる」と「もっともらしい」を区別し、前提が厳密に支持する場合のみ Follows を選びましょう。",
  adviceInferences: "部分的なデータでは結論を急がず、推測の代わりに「情報不足」を選びましょう。",
  adviceArguments: "論証を評価するときは、結論を支持する証拠があるか、過度な一般化になっていないかを確認しましょう。",
  noAssessment: "評価記録が見つかりません。",
  takeAssessment: "評価を受ける",
  correctLabel: "正解",
  qualityNotice: "回答品質の注意",
  referenceRange: "一般的な参考範囲",
  referenceRangeDesc: "アプリ内の総合スコアは通常55〜85程度です。初回が70未満でも珍しくありません。",
};

export default function CriticalThinkingReport() {
  const t = useI18n(zh, en, ja);
  const [data, setData] = useState<CriticalThinkingData | { error: string } | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/assessment/critical-thinking/latest").then((r) => r.json()).then((d) => {
      setData(d);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  if (loading) return <div className="min-h-screen bg-navy-950 flex items-center justify-center"><div className="w-5 h-5 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin" /></div>;

  if (!data || "error" in data) {
    return <div className="min-h-screen bg-navy-950 text-white"><AppHeader showUser backTo="/dashboard" backLabel={t.dashboard} /><div className="flex items-center justify-center" style={{ minHeight: "calc(100vh - 56px)" }}><div className="text-center"><p className="text-slate-400 mb-4">{data?.error || t.noAssessment}</p><Link href="/assessment/critical-thinking" className="text-indigo-400 hover:text-indigo-300">{t.takeAssessment}</Link></div></div></div>;
  }

  const c = data.current;
  const subtests = [
    { key: "assumptions", label: t.assumptions, score: c.assumptions, advice: t.adviceAssumptions },
    { key: "deductions", label: t.deductions, score: c.deductions, advice: t.adviceDeductions },
    { key: "inferences", label: t.inferences, score: c.inferences, advice: t.adviceInferences },
    { key: "arguments", label: t.arguments, score: c.arguments, advice: t.adviceArguments },
  ].sort((a, b) => a.score - b.score);
  const weakest = subtests[0];
  const summaryItems: ReportSummaryItem[] = [
    { label: t.summaryOverall, value: `${c.overallScore}/100`, tone: c.overallScore >= 70 ? "good" : "warn" },
    { label: t.summaryWeakest, value: weakest.label, tone: "warn" },
  ];

  return (
    <div className="min-h-screen bg-navy-950 text-white">
      <AppHeader showUser backTo="/dashboard" backLabel={t.dashboard} />
      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8 animate-fade-in">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-8">
          <div><h1 className="text-2xl font-semibold mb-1">{t.title}</h1><p className="text-sm text-slate-400">{t.subtitle}</p></div>
          <div className="flex items-center gap-3">
            <button onClick={() => window.print()} className="no-print inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-md bg-slate-500/10 text-slate-400 border border-slate-500/20 hover:bg-slate-500/20 transition-colors"><Printer className="w-3.5 h-3.5" />{t.print}</button>
            <Link href="/report/critical-thinking/history" className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-md bg-slate-500/10 text-slate-400 border border-slate-500/20 hover:bg-slate-500/20 transition-colors"><History className="w-3.5 h-3.5" />{t.history}</Link>
            <Link href="/assessment/critical-thinking" className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-md bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 hover:bg-indigo-500/20 transition-colors"><RotateCcw className="w-3.5 h-3.5" />{t.retake}</Link>
          </div>
        </div>

        <ReportSummary title={t.summaryTitle} items={summaryItems} note={t.summaryNote} />

        {c.quality && c.quality.length > 0 && (
          <div className="mb-6 p-4 rounded-lg bg-amber-500/10 border border-amber-500/20">
            <p className="text-xs text-amber-400 font-medium mb-1">{t.qualityNotice}</p>
            {c.quality.map((w, i) => <p key={i} className="text-xs text-amber-400/80">{w}</p>)}
          </div>
        )}

        <section className="mb-8 rounded-xl border border-sky-500/20 bg-sky-500/5 p-5">
          <p className="text-xs font-semibold text-sky-400 mb-1">{t.referenceRange}</p>
          <p className="text-xs text-slate-400 leading-relaxed">{t.referenceRangeDesc}</p>
        </section>

        <div className="rounded-2xl border border-indigo-500/25 bg-indigo-500/5 p-6 mb-8">
          <div className="flex items-center gap-2 mb-3"><Scale className="w-4 h-4 text-indigo-400" /><p className="text-[10px] text-slate-500">{t.overall}</p></div>
          <p className="text-4xl font-bold text-indigo-400">{c.overallScore}<span className="text-sm text-slate-500">/100</span></p>
          <p className="text-[10px] text-slate-500 mt-2">{c.correct}/{c.total} {t.correctLabel}</p>
          <div className="h-2 bg-navy-850/50 rounded-full overflow-hidden mt-3"><div className="h-full bg-indigo-500 rounded-full" style={{ width: c.overallScore + "%" }} /></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-8">
          {subtests.map((s) => (
            <div key={s.key} className="mq-surface rounded-xl p-4">
              <div className="flex items-center justify-between mb-2">
                <p className="text-xs font-medium text-slate-200">{s.label}</p>
                <p className="text-lg font-bold text-indigo-400">{s.score}%</p>
              </div>
              <div className="h-1.5 bg-navy-850/50 rounded-full overflow-hidden mb-3"><div className="h-full bg-indigo-500 rounded-full" style={{ width: s.score + "%" }} /></div>
              <p className="text-xs text-slate-400 leading-relaxed">{s.advice}</p>
            </div>
          ))}
        </div>

        <section className="mb-8 rounded-xl border border-amber-500/20 bg-amber-500/5 p-5">
          <div className="flex items-center gap-2 mb-2"><Lightbulb className="w-4 h-4 text-amber-400" /><h2 className="text-sm font-semibold">{t.adviceTitle}</h2></div>
          <p className="text-xs text-slate-400 leading-relaxed">{weakest.advice}</p>
        </section>

        <AssessmentInfoSection info={CRITICAL_THINKING_INFO} />
      </main>
    </div>
  );
}
