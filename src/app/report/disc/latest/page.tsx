"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import AppHeader from "@/components/app-header";
import AssessmentInfoSection from "@/components/assessment-info-section";
import ReportSummary, { ReportSummaryItem } from "@/components/report-summary";
import { DISC_INFO } from "@/lib/assessment-info";
import { useI18n, useLang } from "@/lib/i18n";
import type { DiscTrait } from "@/lib/questions/disc";
import { History, Printer, RotateCcw } from "lucide-react";

interface DiscData {
  current: {
    id: string;
    d: number;
    i: number;
    s: number;
    c: number;
    dominant: DiscTrait;
    secondary: DiscTrait;
    balance: number;
    createdAt: string;
    quality: string[] | null;
  };
}

const STYLES: Record<DiscTrait, { nameEn: string; nameZh: string; nameJa: string; descEn: string; descZh: string; descJa: string; color: string }> = {
  D: {
    nameEn: "Dominance",
    nameZh: "支配型",
    nameJa: "支配型",
    descEn: "Direct, results-focused, and comfortable taking charge. You move fast and expect progress.",
    descZh: "直接、结果导向、敢于拍板。你行动快，看重进展。",
    descJa: "直接的で結果重視、主導権を取りやすい。素早く進展を求めます。",
    color: "text-rose-400",
  },
  I: {
    nameEn: "Influence",
    nameZh: "影响型",
    nameJa: "影響型",
    descEn: "Expressive, optimistic, and persuasive. You energize people and build connections.",
    descZh: "表达丰富、乐观、有感染力。你擅长带动人并建立连接。",
    descJa: "表現豊かで楽観的、説得力がある。人を元気づけ、つながりを作ります。",
    color: "text-amber-400",
  },
  S: {
    nameEn: "Steadiness",
    nameZh: "稳健型",
    nameJa: "安定型",
    descEn: "Calm, supportive, and consistent. You protect stability and value trusted relationships.",
    descZh: "冷静、支持性强、稳定一致。你维护稳定，重视可信赖的关系。",
    descJa: "穏やかで協力的、一貫性がある。安定を守り、信頼関係を大切にします。",
    color: "text-emerald-400",
  },
  C: {
    nameEn: "Conscientiousness",
    nameZh: "谨慎型",
    nameJa: "慎重型",
    descEn: "Precise, analytical, and quality-driven. You verify details and follow standards.",
    descZh: "精确、分析型、质量导向。你核对细节并遵守标准。",
    descJa: "正確で分析的、品質重視。詳細を確認し、標準に従います。",
    color: "text-cyan-400",
  },
};

const zh = {
  dashboard: "返回",
  title: "工作风格报告",
  subtitle: "DISC 四型偏好与协作建议",
  print: "打印",
  history: "历史",
  retake: "重测",
  dominant: "主导风格",
  balance: "风格平衡",
  summaryTitle: "执行摘要",
  summaryStyle: "主导风格",
  summaryBalance: "平衡度",
  summaryNote: "风格没有好坏：它描述你偏好的工作方式，也提示你容易忽略的协作方式。",
  scoresTitle: "四型得分",
  adviceTitle: "协作建议",
  adviceNote: "和不同风格的人协作时，用对方偏好的节奏沟通，能减少摩擦。",
  noAssessment: "未找到测评记录。",
  takeAssessment: "去做测评",
  qualityNotice: "作答质量提示",
  referenceRange: "典型表现参考",
  referenceRangeDesc: "四型得分通常不会完全均等；若四个维度接近，说明你在不同情境下会灵活切换风格。",
};

const en: typeof zh = {
  dashboard: "Dashboard",
  title: "Workplace Behavior Style Report",
  subtitle: "DISC preferences and collaboration advice",
  print: "Print",
  history: "History",
  retake: "Retake",
  dominant: "Dominant Style",
  balance: "Style Balance",
  summaryTitle: "Executive Summary",
  summaryStyle: "Dominant Style",
  summaryBalance: "Balance",
  summaryNote: "Styles are not good or bad: they describe how you prefer to work and what you may overlook.",
  scoresTitle: "Four Styles",
  adviceTitle: "Collaboration Advice",
  adviceNote: "When working with other styles, matching their preferred pace reduces friction.",
  noAssessment: "No assessment found.",
  takeAssessment: "Take the assessment",
  qualityNotice: "Response quality notice",
  referenceRange: "Typical pattern",
  referenceRangeDesc: "The four styles are rarely equal; when they are close, you likely adapt your style across situations.",
};

const ja: typeof zh = {
  dashboard: "戻る",
  title: "職場の行動スタイルレポート",
  subtitle: "DISC選好と協働アドバイス",
  print: "印刷",
  history: "履歴",
  retake: "再受験",
  dominant: "支配的スタイル",
  balance: "スタイルバランス",
  summaryTitle: "エグゼクティブサマリー",
  summaryStyle: "支配的スタイル",
  summaryBalance: "バランス",
  summaryNote: "スタイルに良い悪いはありません。好む働き方と見落としがちな協働方法を示します。",
  scoresTitle: "4つのスタイル",
  adviceTitle: "協働アドバイス",
  adviceNote: "異なるスタイルの人と働くときは、相手の好むペースに合わせると摩擦が減ります。",
  noAssessment: "評価記録が見つかりません。",
  takeAssessment: "評価を受ける",
  qualityNotice: "回答品質の注意",
  referenceRange: "典型的なパターン",
  referenceRangeDesc: "4つのスタイルが完全に等しくなることはまれです。近い場合は状況に応じてスタイルを使い分けている可能性があります。",
};

export default function DiscReport() {
  const t = useI18n(zh, en, ja);
  const { lang } = useLang();
  const [data, setData] = useState<DiscData | { error: string } | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/assessment/disc/latest").then((r) => r.json()).then((d) => {
      setData(d);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  if (loading) return <div className="min-h-screen bg-navy-950 flex items-center justify-center"><div className="w-5 h-5 border-2 border-rose-500 border-t-transparent rounded-full animate-spin" /></div>;

  if (!data || "error" in data) {
    return <div className="min-h-screen bg-navy-950 text-white"><AppHeader showUser backTo="/dashboard" backLabel={t.dashboard} /><div className="flex items-center justify-center" style={{ minHeight: "calc(100vh - 56px)" }}><div className="text-center"><p className="text-slate-400 mb-4">{data?.error || t.noAssessment}</p><Link href="/assessment/disc" className="text-rose-400 hover:text-rose-300">{t.takeAssessment}</Link></div></div></div>;
  }

  const c = data.current;
  const dominant = STYLES[c.dominant];
  const scoreByKey: Record<DiscTrait, number> = { D: c.d, I: c.i, S: c.s, C: c.c };
  const rows = (["D", "I", "S", "C"] as DiscTrait[]).map((key) => ({ key, style: STYLES[key], score: scoreByKey[key] }));
  const summaryItems: ReportSummaryItem[] = [
    { label: t.summaryStyle, value: lang === "ja" ? dominant.nameJa : lang === "zh" ? dominant.nameZh : dominant.nameEn, tone: "info" },
    { label: t.summaryBalance, value: `${c.balance}/100`, tone: c.balance >= 60 ? "good" : "warn" },
  ];

  return (
    <div className="min-h-screen bg-navy-950 text-white">
      <AppHeader showUser backTo="/dashboard" backLabel={t.dashboard} />
      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8 animate-fade-in">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-8">
          <div><h1 className="text-2xl font-semibold mb-1">{t.title}</h1><p className="text-sm text-slate-400">{t.subtitle}</p></div>
          <div className="flex items-center gap-3">
            <button onClick={() => window.print()} className="no-print inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-md bg-slate-500/10 text-slate-400 border border-slate-500/20 hover:bg-slate-500/20 transition-colors"><Printer className="w-3.5 h-3.5" />{t.print}</button>
            <Link href="/report/disc/history" className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-md bg-slate-500/10 text-slate-400 border border-slate-500/20 hover:bg-slate-500/20 transition-colors"><History className="w-3.5 h-3.5" />{t.history}</Link>
            <Link href="/assessment/disc" className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-md bg-rose-500/10 text-rose-400 border border-rose-500/20 hover:bg-rose-500/20 transition-colors"><RotateCcw className="w-3.5 h-3.5" />{t.retake}</Link>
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

        <section className="rounded-2xl border border-rose-500/25 bg-rose-500/5 p-6 mb-8">
          <p className="text-[10px] text-slate-500 mb-2">{t.dominant}</p>
          <p className={"text-3xl font-bold mb-2 " + dominant.color}>{lang === "ja" ? dominant.nameJa : lang === "zh" ? dominant.nameZh : dominant.nameEn}</p>
          <p className="text-sm text-slate-300 leading-relaxed">{lang === "ja" ? dominant.descJa : lang === "zh" ? dominant.descZh : dominant.descEn}</p>
        </section>

        <section className="mb-8">
          <h2 className="text-sm font-semibold mb-4">{t.scoresTitle}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {rows.map((row) => (
              <div key={row.key} className="mq-surface rounded-xl p-4">
                <div className="flex items-center justify-between mb-2">
                  <p className={"text-xs font-semibold " + row.style.color}>{lang === "ja" ? row.style.nameJa : lang === "zh" ? row.style.nameZh : row.style.nameEn}</p>
                  <p className="text-lg font-bold">{row.score}%</p>
                </div>
                <div className="h-1.5 bg-navy-850/50 rounded-full overflow-hidden"><div className="h-full bg-white/30 rounded-full" style={{ width: row.score + "%" }} /></div>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-8 rounded-xl border border-amber-500/20 bg-amber-500/5 p-5">
          <h2 className="text-sm font-semibold mb-2">{t.adviceTitle}</h2>
          <p className="text-xs text-slate-400 leading-relaxed">{t.adviceNote}</p>
        </section>

        <AssessmentInfoSection info={DISC_INFO} />
      </main>
    </div>
  );
}
