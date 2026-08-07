"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import AppHeader from "@/components/app-header";
import AssessmentInfoSection from "@/components/assessment-info-section";
import AddGoalButton from "@/components/add-goal-button";
import ReportSummary from "@/components/report-summary";
import { CHARACTER_STRENGTHS_INFO } from "@/lib/assessment-info";
import { getCharacterStrengthsGrowth, getCharacterStrengthsInsights } from "@/lib/character-strengths-report";
import { translateWarning } from "@/lib/quality-zh";
import { useI18n } from "@/lib/i18n";
import { AlertTriangle, History, Printer, RotateCcw, Sparkles } from "lucide-react";

const zh = {
  dashboard: "返回",
  title: "品格优势报告",
  subtitle: "你的 24 项品格优势画像",
  withComparison: " - 含对比",
  print: "打印",
  history: "历史",
  retake: "重测",
  topTitle: "核心优势",
  growthTitle: "成长空间",
  actions: "本周行动",
  noAssessment: "未找到测评记录。",
  takeAssessment: "去做测评",
  qualityTitle: "作答质量提示",
  summaryTitle: "执行摘要",
  summaryStrength: "核心优势",
  summaryGap: "成长空间",
  summaryFocus: "本周焦点",
  summaryNote: "把成长空间中的第一条行动加入你的个人目标。",
};

const en: typeof zh = {
  dashboard: "Dashboard",
  title: "Character Strengths Report",
  subtitle: "Your 24-strength profile",
  withComparison: " - with comparison",
  print: "Print",
  history: "History",
  retake: "Retake",
  topTitle: "Signature Strengths",
  growthTitle: "Growth Areas",
  actions: "This Week",
  noAssessment: "No assessment found.",
  takeAssessment: "Take the assessment",
  qualityTitle: "Response Quality",
  summaryTitle: "Executive Summary",
  summaryStrength: "Core Strength",
  summaryGap: "Growth Area",
  summaryFocus: "This Week",
  summaryNote: "Add the first action from your growth area to your personal goals.",
};

const ja: typeof zh = {
  dashboard: "ダッシュボード",
  title: "品格の強みレポート",
  subtitle: "24の強みプロフィール",
  withComparison: " - 前回比較",
  print: "印刷",
  history: "履歴",
  retake: "再テスト",
  topTitle: "主な強み",
  growthTitle: "成長領域",
  actions: "今週の行動",
  noAssessment: "テスト結果が見つかりません。",
  takeAssessment: "テストを受ける",
  qualityTitle: "回答品質",
  summaryTitle: "エグゼクティブサマリー",
  summaryStrength: "中心的な強み",
  summaryGap: "成長領域",
  summaryFocus: "今週の焦点",
  summaryNote: "成長領域の最初のアクションを目標に追加しましょう。",
};

export default function CharacterStrengthsReport() {
  const t = useI18n(zh, en, ja);
  const zhMode = t === zh;
  const jaMode = t === ja;
  const [data, setData] = useState<Record<string, unknown> | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/assessment/character-strengths/latest").then((r) => r.json()).then((d) => {
      setData(d);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  if (loading) return <div className="min-h-screen bg-navy-950 flex items-center justify-center"><div className="w-5 h-5 border-2 border-amber-500 border-t-transparent rounded-full animate-spin" /></div>;

  if (!data || "error" in data || !data.current) {
    return <div className="min-h-screen bg-navy-950 text-white"><AppHeader showUser backTo="/dashboard" backLabel={t.dashboard} /><div className="flex items-center justify-center" style={{ minHeight: "calc(100vh - 56px)" }}><div className="text-center"><p className="text-slate-400 mb-4">{t.noAssessment}</p><Link href="/assessment/character-strengths" className="text-amber-400 hover:text-amber-300">{t.takeAssessment}</Link></div></div></div>;
  }

  const current = data.current as unknown as Record<string, number>;
  const previous = (data.previous as Record<string, number> | null) || null;
  const strengths = getCharacterStrengthsInsights(current, 5);
  const growth = getCharacterStrengthsGrowth(current, 3);
  const warnings = ((data.quality as { warnings?: string[] } | null)?.warnings) || [];
  const previousStrength = previous ? getCharacterStrengthsInsights(previous, 1)[0]?.labelEn : null;
  const summaryItems = [
    { label: t.summaryStrength, value: strengths[0] ? (zhMode ? strengths[0].labelZh : jaMode ? strengths[0].labelJa : strengths[0].labelEn) : "—", tone: "good" as const },
    { label: t.summaryGap, value: growth[0] ? (zhMode ? growth[0].labelZh : jaMode ? growth[0].labelJa : growth[0].labelEn) : "—", tone: "warn" as const },
    { label: t.summaryFocus, value: growth[0] ? (zhMode ? growth[0].actionZh : jaMode ? growth[0].actionJa : growth[0].actionEn) : "—", tone: "info" as const },
  ];

  return (
    <div className="min-h-screen bg-navy-950 text-white">
      <AppHeader showUser backTo="/dashboard" backLabel={t.dashboard} />
      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-8 animate-fade-in">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-8">
          <div><h1 className="text-2xl font-semibold mb-1">{t.title}</h1><p className="text-sm text-slate-400">{t.subtitle}{previous ? t.withComparison : ""}</p></div>
          <div className="flex items-center gap-3">
            <button onClick={() => window.print()} className="no-print inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-md bg-slate-500/10 text-slate-400 border border-slate-500/20 hover:bg-slate-500/20 transition-colors"><Printer className="w-3.5 h-3.5" />{t.print}</button>
            <Link href="/report/character-strengths/history" className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-md bg-slate-500/10 text-slate-400 border border-slate-500/20 hover:bg-slate-500/20 transition-colors"><History className="w-3.5 h-3.5" />{t.history}</Link>
            <Link href="/assessment/character-strengths" className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-md bg-amber-500/10 text-amber-400 border border-amber-500/20 hover:bg-amber-500/20 transition-colors"><RotateCcw className="w-3.5 h-3.5" />{t.retake}</Link>
          </div>
        </div>

        <ReportSummary title={t.summaryTitle} items={summaryItems} note={t.summaryNote} />
        {previousStrength && <p className="text-xs text-slate-500 mt-2">Previous top strength: {previousStrength}</p>}

        {warnings.length > 0 && (
          <div className="mb-8 rounded-xl border border-amber-500/25 bg-amber-500/10 p-4">
            <div className="flex items-center gap-2 mb-1"><AlertTriangle className="w-4 h-4 text-amber-400" /><h2 className="text-xs font-semibold text-amber-400">{t.qualityTitle}</h2></div>
            <ul className="space-y-1">{warnings.map((w, i) => <li key={i} className="text-xs text-amber-300/80 leading-relaxed">{zhMode ? translateWarning(w) : w}</li>)}</ul>
          </div>
        )}

        <section className="mb-10">
          <h2 className="text-sm font-semibold mb-4 flex items-center gap-2"><Sparkles className="w-4 h-4 text-amber-400" />{t.topTitle}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {strengths.map((item) => (
              <div key={item.key} className="p-5 rounded-xl mq-surface">
                  <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2"><span className="text-sm font-semibold">{zhMode ? item.labelZh : jaMode ? item.labelJa : item.labelEn}</span></div>
                  <span className="text-xs font-mono text-amber-400">{item.score}%</span>
                </div>
                <p className="text-xs text-slate-400 mb-3">{zhMode ? item.descriptionZh : jaMode ? item.descriptionJa : item.descriptionEn}</p>
                <p className="text-[10px] text-slate-500 mb-1">{t.actions}</p>
                <div className="flex items-start gap-2 text-xs text-slate-300 leading-relaxed">
                  <span className="flex-1">{zhMode ? item.actionZh : jaMode ? item.actionJa : item.actionEn}</span>
                  <AddGoalButton title={zhMode ? item.actionZh : jaMode ? item.actionJa : item.actionEn} className="ml-auto shrink-0" />
                </div>
              </div>
            ))}
          </div>
        </section>

        {growth.length > 0 && (
          <section className="mb-10">
            <h2 className="text-sm font-semibold mb-4">{t.growthTitle}</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {growth.map((item) => (
                <div key={item.key} className="p-4 rounded-xl mq-surface">
                  <div className="flex items-center justify-between mb-1"><span className="text-sm font-semibold">{zhMode ? item.labelZh : jaMode ? item.labelJa : item.labelEn}</span><span className="text-xs font-mono text-slate-500">{item.score}%</span></div>
                  <p className="text-xs text-slate-500 leading-relaxed">{zhMode ? item.actionZh : jaMode ? item.actionJa : item.actionEn}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        <AssessmentInfoSection info={CHARACTER_STRENGTHS_INFO} />
      </main>
    </div>
  );
}
