"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, ResponsiveContainer } from "recharts";
import AppHeader from "@/components/app-header";
import AssessmentInfoSection from "@/components/assessment-info-section";
import ReportSummary, { ReportSummaryItem } from "@/components/report-summary";
import { INTERPERSONAL_INFO } from "@/lib/assessment-info";
import { translateWarning } from "@/lib/quality-zh";
import { CONFLICT_STYLES, EMPATHY_SUBSCALES } from "@/lib/questions/interpersonal";
import { useI18n } from "@/lib/i18n";
import { InterpersonalLatestData } from "@/lib/api-types";
import { AlertTriangle, Heart, History, Printer, RotateCcw, Scale, Sparkles } from "lucide-react";

const zh = {
  dashboard: "返回",
  title: "人际与协作报告",
  subtitle: "共情四维与冲突风格",
  print: "打印",
  history: "历史",
  retake: "重测",
  empathyTitle: "共情雷达",
  conflictTitle: "冲突风格",
  dominantTitle: "主导风格",
  dominantDesc: "你在冲突中默认最常使用的方式；不同场景需要不同风格。",
  balanceNote: "风格平衡度",
  summaryTitle: "执行摘要",
  summaryEmpathy: "共情平衡",
  summaryStyle: "主导风格",
  summaryNote: "观点采择和共情关心高时，沟通更顺畅；个人困扰高时，先练习情绪边界。",
  noAssessment: "未找到评估记录。",
  takeAssessment: "去做评估",
  qualityTitle: "作答质量提示",
};

const en: typeof zh = {
  dashboard: "Dashboard",
  title: "Interpersonal & Collaboration Report",
  subtitle: "Empathy dimensions and conflict styles",
  print: "Print",
  history: "History",
  retake: "Retake",
  empathyTitle: "Empathy Radar",
  conflictTitle: "Conflict Styles",
  dominantTitle: "Dominant Style",
  dominantDesc: "The approach you default to in conflict; different situations call for different styles.",
  balanceNote: "Style balance",
  summaryTitle: "Executive Summary",
  summaryEmpathy: "Empathy Balance",
  summaryStyle: "Dominant Style",
  summaryNote: "Higher perspective taking and empathic concern support smoother communication; high personal distress calls for emotional boundary practice.",
  noAssessment: "No assessment found.",
  takeAssessment: "Take the assessment",
  qualityTitle: "Response Quality",
};

export default function InterpersonalReport() {
  const t = useI18n(zh, en);
  const zhMode = t === zh;
  const [data, setData] = useState<InterpersonalLatestData | { error: string } | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/assessment/interpersonal/latest").then((r) => r.json()).then((d) => {
      setData(d);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  if (loading) return <div className="min-h-screen bg-navy-950 flex items-center justify-center"><div className="w-5 h-5 border-2 border-teal-500 border-t-transparent rounded-full animate-spin" /></div>;

  if (!data || "error" in data) {
    return <div className="min-h-screen bg-navy-950 text-white"><AppHeader showUser backTo="/dashboard" backLabel={t.dashboard} /><div className="flex items-center justify-center" style={{ minHeight: "calc(100vh - 56px)" }}><div className="text-center"><p className="text-slate-400 mb-4">{data?.error || t.noAssessment}</p><Link href="/assessment/interpersonal" className="text-teal-400 hover:text-teal-300">{t.takeAssessment}</Link></div></div></div>;
  }

  const c = data.current;
  const empathyData = EMPATHY_SUBSCALES.map((s) => ({
    dimension: zhMode ? s.labelZh : s.label,
    score: Math.round((c as unknown as Record<string, number>)["empathy" + s.key[0].toUpperCase() + s.key.slice(1)] || 0),
  }));
  const dominant = CONFLICT_STYLES.find((s) => s.key === c.dominantStyle);
  const secondary = CONFLICT_STYLES.find((s) => s.key === c.secondaryStyle);
  const summaryItems: ReportSummaryItem[] = [
    { label: t.summaryEmpathy, value: `${Math.round(c.empathyBalance)}/100`, tone: c.empathyBalance >= 70 ? "good" : "info" },
    { label: t.summaryStyle, value: zhMode ? dominant?.labelZh || c.dominantStyle : dominant?.label || c.dominantStyle, tone: "info" },
  ];

  return (
    <div className="min-h-screen bg-navy-950 text-white">
      <AppHeader showUser backTo="/dashboard" backLabel={t.dashboard} />
      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8 animate-fade-in">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-8">
          <div><h1 className="text-2xl font-semibold mb-1">{t.title}</h1><p className="text-sm text-slate-400">{t.subtitle}</p></div>
          <div className="flex items-center gap-3">
            <button onClick={() => window.print()} className="no-print inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-md bg-slate-500/10 text-slate-400 border border-slate-500/20 hover:bg-slate-500/20 transition-colors"><Printer className="w-3.5 h-3.5" />{t.print}</button>
            <Link href="/report/interpersonal/history" className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-md bg-slate-500/10 text-slate-400 border border-slate-500/20 hover:bg-slate-500/20 transition-colors"><History className="w-3.5 h-3.5" />{t.history}</Link>
            <Link href="/assessment/interpersonal" className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-md bg-teal-500/10 text-teal-400 border border-teal-500/20 hover:bg-teal-500/20 transition-colors"><RotateCcw className="w-3.5 h-3.5" />{t.retake}</Link>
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

        <section className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-8">
          <div className="rounded-2xl mq-surface p-6">
            <div className="flex items-center gap-2 mb-4"><Heart className="w-4 h-4 text-pink-400" /><h2 className="text-sm font-semibold">{t.empathyTitle}</h2></div>
            <ResponsiveContainer width="100%" height={280}>
              <RadarChart data={empathyData} cx="50%" cy="50%" outerRadius="72%" margin={{ top: 40, right: 40, bottom: 40, left: 40 }}>
                <PolarGrid stroke="#24252a" />
                <PolarAngleAxis dataKey="dimension" tick={{ fill: "#9b9ca1", fontSize: 11 }} />
                <PolarRadiusAxis domain={[0, 100]} tick={false} axisLine={false} />
                <Radar dataKey="score" stroke="#f472b6" fill="#f472b6" fillOpacity={0.22} />
              </RadarChart>
            </ResponsiveContainer>
          </div>

          <div className="rounded-2xl mq-surface p-6">
            <div className="flex items-center gap-2 mb-4"><Scale className="w-4 h-4 text-teal-400" /><h2 className="text-sm font-semibold">{t.conflictTitle}</h2></div>
            <div className="space-y-3">
              {CONFLICT_STYLES.map((s) => {
                const score = Math.round((c as unknown as Record<string, number>)["conflict" + s.key[0].toUpperCase() + s.key.slice(1)] || 0);
                const isDominant = s.key === c.dominantStyle;
                return (
                  <div key={s.key}>
                    <div className="flex items-center justify-between mb-1">
                      <p className={"text-xs " + (isDominant ? "font-semibold text-teal-300" : "text-slate-400")}>{zhMode ? s.labelZh : s.label}{isDominant ? " · ★" : ""}</p>
                      <span className="text-xs font-mono text-slate-300">{score}</span>
                    </div>
                    <div className="h-1.5 bg-navy-850/50 rounded-full overflow-hidden"><div className={"h-full rounded-full " + (isDominant ? "bg-teal-400" : "bg-teal-600/50")} style={{ width: score + "%" }} /></div>
                  </div>
                );
              })}
            </div>
            <div className="mt-5 rounded-xl border border-teal-500/20 bg-teal-500/5 p-4">
              <div className="flex items-center gap-2 mb-1"><Sparkles className="w-3.5 h-3.5 text-teal-400" /><p className="text-xs font-semibold text-teal-300">{t.dominantTitle}: {zhMode ? dominant?.labelZh : dominant?.label}</p></div>
              <p className="text-[10px] text-slate-500 mt-1">{t.dominantDesc} · {t.balanceNote} {Math.round(c.styleBalance)}</p>
              <p className="text-[10px] text-slate-500 mt-1">{zhMode ? "次选" : "Secondary"}: {zhMode ? secondary?.labelZh : secondary?.label}</p>
            </div>
          </div>
        </section>

        <AssessmentInfoSection info={INTERPERSONAL_INFO} />
      </main>
    </div>
  );
}
