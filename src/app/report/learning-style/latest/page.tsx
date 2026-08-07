"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import AppHeader from "@/components/app-header";
import AssessmentInfoSection from "@/components/assessment-info-section";
import QualityWarning from "@/components/quality-warning";
import ReportSummary, { ReportSummaryItem } from "@/components/report-summary";
import { LEARNING_STYLE_INFO } from "@/lib/assessment-info";
import { useI18n } from "@/lib/i18n";
import { LearningStyleLatestData } from "@/lib/api-types";
import { GraduationCap, History, Printer, RotateCcw } from "lucide-react";

const zh = {
  dashboard: "返回",
  title: "感官学习风格报告",
  subtitle: "视觉 · 听觉 · 动觉",
  print: "打印",
  history: "历史",
  retake: "重测",
  summaryTitle: "执行摘要",
  summaryType: "你的风格",
  summaryNote: "混合型意味着你没有单一偏好，可以按任务灵活选择学习方式。",
  visual: "视觉型",
  visualDesc: "图表、画面和文字让你更容易理解。学习时可以多用思维导图、示意图和颜色标注。",
  auditory: "听觉型",
  auditoryDesc: "讲解、讨论和音频让你更容易吸收。可以尝试把要点讲给别人听，或用播客补充学习。",
  kinesthetic: "动觉型",
  kinestheticDesc: "动手、走动和真实体验让你学得更深。可以把知识拆成小实验、练习或身体动作来记忆。",
  mixed: "混合型",
  mixedDesc: "你的感官通道比较均衡，适合混合使用视觉、听觉和动觉材料，根据任务选择最顺手的方式。",
  visualLabel: "视觉",
  auditoryLabel: "听觉",
  kinestheticLabel: "动觉",
  noAssessment: "未找到测试记录。",
  takeAssessment: "去做测试",
};

const en: typeof zh = {
  dashboard: "Dashboard",
  title: "Sensory Learning Style Report",
  subtitle: "Visual · Auditory · Kinesthetic",
  print: "Print",
  history: "History",
  retake: "Retake",
  summaryTitle: "Executive Summary",
  summaryType: "Your style",
  summaryNote: "Mixed means you have no single preference, so choose the format that fits each task.",
  visual: "Visual",
  visualDesc: "Diagrams, images, and text help you understand. Use mind maps, sketches, and color coding when studying.",
  auditory: "Auditory",
  auditoryDesc: "Explanations, discussion, and audio help you absorb. Explain key points aloud or add podcasts to your routine.",
  kinesthetic: "Kinesthetic",
  kinestheticDesc: "Hands-on activity, movement, and real experience deepen learning. Turn knowledge into small experiments or practice.",
  mixed: "Mixed",
  mixedDesc: "Your sensory channels are balanced. Combine visual, auditory, and hands-on materials and choose by task.",
  visualLabel: "Visual",
  auditoryLabel: "Auditory",
  kinestheticLabel: "Kinesthetic",
  noAssessment: "No assessment found.",
  takeAssessment: "Take the test",
};

const ja: typeof zh = {
  dashboard: "ダッシュボード",
  title: "感覚学習スタイルレポート",
  subtitle: "視覚 · 聴覚 · 身体感覚",
  print: "印刷",
  history: "履歴",
  retake: "再受験",
  summaryTitle: "エグゼクティブサマリー",
  summaryType: "あなたのスタイル",
  summaryNote: "混合型は単一の選好がなく、タスクに合わせて学習方法を柔軟に選べるタイプです。",
  visual: "視覚型",
  visualDesc: "図、イメージ、文章があると理解しやすいです。学習ではマインドマップや図解、色分けを活用しましょう。",
  auditory: "聴覚型",
  auditoryDesc: "説明、ディスカッション、音声で吸収しやすいです。要点を声に出して説明したり、ポッドキャストを取り入れましょう。",
  kinesthetic: "身体感覚型",
  kinestheticDesc: "手を動かすこと、体を動かすこと、実際の体験で学びが深まります。知識を小さな実験や練習に分解しましょう。",
  mixed: "混合型",
  mixedDesc: "感覚チャネルがバランスしています。視覚・聴覚・身体感覚の教材を組み合わせ、タスクに合わせて選びましょう。",
  visualLabel: "視覚",
  auditoryLabel: "聴覚",
  kinestheticLabel: "身体感覚",
  noAssessment: "テスト記録が見つかりませんでした。",
  takeAssessment: "テストを受ける",
};

export default function LearningStyleReport() {
  const t = useI18n(zh, en, ja);
  const [data, setData] = useState<LearningStyleLatestData | { error: string } | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/assessment/learning-style/latest").then((r) => r.json()).then((d) => { setData(d); setLoading(false); }).catch(() => setLoading(false));
  }, []);

  if (loading) return <div className="min-h-screen bg-navy-950 flex items-center justify-center"><div className="w-5 h-5 border-2 border-teal-500 border-t-transparent rounded-full animate-spin" /></div>;
  if (!data || "error" in data) {
    return <div className="min-h-screen bg-navy-950 text-white"><AppHeader showUser backTo="/dashboard" backLabel={t.dashboard} /><div className="flex items-center justify-center" style={{ minHeight: "calc(100vh - 56px)" }}><div className="text-center"><p className="text-slate-400 mb-4">{data?.error || t.noAssessment}</p><Link href="/assessment/learning-style" className="text-teal-400 hover:text-teal-300">{t.takeAssessment}</Link></div></div></div>;
  }

  const c = data.current;
  const typeName = c.type === "visual" ? t.visual : c.type === "auditory" ? t.auditory : c.type === "kinesthetic" ? t.kinesthetic : t.mixed;
  const desc = c.type === "visual" ? t.visualDesc : c.type === "auditory" ? t.auditoryDesc : c.type === "kinesthetic" ? t.kinestheticDesc : t.mixedDesc;
  const summaryItems: ReportSummaryItem[] = [
    { label: t.summaryType, value: typeName, tone: "good" },
    { label: t.visualLabel, value: `${c.visualScore}%`, tone: "info" },
    { label: t.auditoryLabel, value: `${c.auditoryScore}%`, tone: "info" },
    { label: t.kinestheticLabel, value: `${c.kinestheticScore}%`, tone: "info" },
  ];
  const channels = [
    { key: "visual", label: t.visualLabel, score: c.visualScore, color: "bg-teal-500", text: "text-teal-300" },
    { key: "auditory", label: t.auditoryLabel, score: c.auditoryScore, color: "bg-amber-500", text: "text-amber-300" },
    { key: "kinesthetic", label: t.kinestheticLabel, score: c.kinestheticScore, color: "bg-rose-500", text: "text-rose-300" },
  ];

  return (
    <div className="min-h-screen bg-navy-950 text-white">
      <AppHeader showUser backTo="/dashboard" backLabel={t.dashboard} />
      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-8">
          <div><h1 className="text-2xl font-semibold mb-1">{t.title}</h1><p className="text-sm text-slate-400">{t.subtitle}</p></div>
          <div className="flex flex-wrap items-center gap-3">
            <button onClick={() => window.print()} className="no-print inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-md bg-slate-500/10 text-slate-400 border border-slate-500/20 hover:bg-slate-500/20 transition-colors"><Printer className="w-3.5 h-3.5" />{t.print}</button>
            <Link href="/report/learning-style/history" className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-md bg-slate-500/10 text-slate-400 border border-slate-500/20 hover:bg-slate-500/20 transition-colors"><History className="w-3.5 h-3.5" />{t.history}</Link>
            <Link href="/assessment/learning-style" className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-md bg-teal-500/10 text-teal-400 border border-teal-500/20 hover:bg-teal-500/20 transition-colors"><RotateCcw className="w-3.5 h-3.5" />{t.retake}</Link>
          </div>
        </div>

        <QualityWarning warnings={data.quality?.warnings || []} />

        <ReportSummary title={t.summaryTitle} items={summaryItems} note={t.summaryNote} />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-8">
          <div className="rounded-2xl border border-teal-500/25 bg-gradient-to-br from-teal-500/10 to-transparent p-6">
            <div className="flex items-center gap-2 mb-3"><GraduationCap className="w-4 h-4 text-teal-400" /><p className="text-xs text-slate-400">{t.summaryType}</p></div>
            <p className="text-3xl font-bold text-teal-400 leading-snug break-words">{typeName}</p>
          </div>
          <div className="lg:col-span-2 rounded-2xl mq-surface p-6">
            <p className="text-sm text-slate-300 leading-relaxed mb-5">{desc}</p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {channels.map((ch) => (
                <div key={ch.key} className="rounded-xl bg-navy-850/50 border border-navy-800/50 p-3">
                  <p className={"text-xs font-medium mb-2 " + ch.text}>{ch.label}</p>
                  <p className="text-2xl font-bold text-slate-100 mb-2">{Math.round(ch.score)}</p>
                  <div className="h-1.5 bg-navy-800 rounded-full overflow-hidden"><div className={"h-full rounded-full " + ch.color} style={{ width: ch.score + "%" }} /></div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <AssessmentInfoSection info={LEARNING_STYLE_INFO} />
      </main>
    </div>
  );
}
