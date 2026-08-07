"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import AppHeader from "@/components/app-header";
import AssessmentInfoSection from "@/components/assessment-info-section";
import QualityWarning from "@/components/quality-warning";
import ReportSummary, { ReportSummaryItem } from "@/components/report-summary";
import { RISK_INFO } from "@/lib/assessment-info";
import { useI18n } from "@/lib/i18n";
import { RiskLatestData } from "@/lib/api-types";
import { History, Printer, RotateCcw, Scale, Sparkles } from "lucide-react";

const zh = {
  dashboard: "返回",
  title: "多领域风险态度报告",
  subtitle: "财务、健康、休闲、社交与道德分领域",
  print: "打印",
  history: "历史",
  retake: "重测",
  overallTitle: "总体风险态度",
  domainsTitle: "分领域风险",
  high: "风险接受度较高",
  mid: "风险接受度中等",
  low: "风险接受度较低",
  summaryTitle: "执行摘要",
  summaryOverall: "总体风险",
  summaryHighest: "最高领域",
  summaryLowest: "最低领域",
  summaryNote: "高风险领域需要更多缓冲与检查；低风险领域说明你更谨慎。",
  financial: "财务",
  health: "健康与安全",
  recreational: "休闲冒险",
  social: "社交",
  ethical: "道德",
  noAssessment: "未找到评估记录。",
  takeAssessment: "去做评估",
};

const en: typeof zh = {
  dashboard: "Dashboard",
  title: "Multi-Domain Risk Attitude Report",
  subtitle: "Financial, health, recreation, social, and ethical domains",
  print: "Print",
  history: "History",
  retake: "Retake",
  overallTitle: "Overall Risk Attitude",
  domainsTitle: "Risk by Domain",
  high: "Higher risk acceptance",
  mid: "Moderate risk acceptance",
  low: "Lower risk acceptance",
  summaryTitle: "Executive Summary",
  summaryOverall: "Overall risk",
  summaryHighest: "Highest domain",
  summaryLowest: "Lowest domain",
  summaryNote: "Higher-risk domains call for more buffers and checkpoints; lower-risk domains show where you are cautious.",
  financial: "Financial",
  health: "Health & Safety",
  recreational: "Recreational",
  social: "Social",
  ethical: "Ethical",
  noAssessment: "No assessment found.",
  takeAssessment: "Take the assessment",
};

export default function RiskReport() {
  const t = useI18n(zh, en);
  const [data, setData] = useState<RiskLatestData | { error: string } | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/assessment/risk/latest").then((r) => r.json()).then((d) => {
      setData(d);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  if (loading) return <div className="min-h-screen bg-navy-950 flex items-center justify-center"><div className="w-5 h-5 border-2 border-orange-500 border-t-transparent rounded-full animate-spin" /></div>;

  if (!data || "error" in data) {
    return <div className="min-h-screen bg-navy-950 text-white"><AppHeader showUser backTo="/dashboard" backLabel={t.dashboard} /><div className="flex items-center justify-center" style={{ minHeight: "calc(100vh - 56px)" }}><div className="text-center"><p className="text-slate-400 mb-4">{data?.error || t.noAssessment}</p><Link href="/assessment/risk" className="text-orange-400 hover:text-orange-300">{t.takeAssessment}</Link></div></div></div>;
  }

  const c = data.current;
  const domains = [
    { key: "financial", label: t.financial, score: c.financialScore },
    { key: "health", label: t.health, score: c.healthScore },
    { key: "recreational", label: t.recreational, score: c.recreationalScore },
    { key: "social", label: t.social, score: c.socialScore },
    { key: "ethical", label: t.ethical, score: c.ethicalScore },
  ];
  const sorted = [...domains].sort((a, b) => b.score - a.score);
  const level = (score: number) => score >= 70 ? t.high : score >= 45 ? t.mid : t.low;
  const summaryItems: ReportSummaryItem[] = [
    { label: t.summaryOverall, value: `${Math.round(c.overallScore)}/100`, tone: c.overallScore >= 70 ? "warn" : "info" },
    { label: t.summaryHighest, value: sorted[0]?.label || "—", tone: "warn" },
    { label: t.summaryLowest, value: sorted[sorted.length - 1]?.label || "—", tone: "good" },
  ];

  return (
    <div className="min-h-screen bg-navy-950 text-white">
      <AppHeader showUser backTo="/dashboard" backLabel={t.dashboard} />
      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-8">
          <div><h1 className="text-2xl font-semibold mb-1">{t.title}</h1><p className="text-sm text-slate-400">{t.subtitle}</p></div>
          <div className="flex flex-wrap items-center gap-3">
            <button onClick={() => window.print()} className="no-print inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-md bg-slate-500/10 text-slate-400 border border-slate-500/20 hover:bg-slate-500/20 transition-colors"><Printer className="w-3.5 h-3.5" />{t.print}</button>
            <Link href="/report/risk/history" className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-md bg-slate-500/10 text-slate-400 border border-slate-500/20 hover:bg-slate-500/20 transition-colors"><History className="w-3.5 h-3.5" />{t.history}</Link>
            <Link href="/assessment/risk" className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-md bg-orange-500/10 text-orange-400 border border-orange-500/20 hover:bg-orange-500/20 transition-colors"><RotateCcw className="w-3.5 h-3.5" />{t.retake}</Link>
          </div>
        </div>

        <QualityWarning warnings={data.quality?.warnings || []} />

        <ReportSummary title={t.summaryTitle} items={summaryItems} note={t.summaryNote} />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-8">
          <div className="rounded-2xl border border-orange-500/25 bg-gradient-to-br from-orange-500/10 to-transparent p-6">
            <div className="flex items-center gap-2 mb-3"><Scale className="w-4 h-4 text-orange-400" /><p className="text-xs text-slate-400">{t.overallTitle}</p></div>
            <p className="text-5xl font-bold text-orange-400">{Math.round(c.overallScore)}</p>
            <div className="h-2 bg-navy-850/50 rounded-full overflow-hidden mt-4"><div className="h-full bg-orange-500 rounded-full" style={{ width: c.overallScore + "%" }} /></div>
          </div>
          <div className="lg:col-span-2 rounded-2xl mq-surface p-6">
            <div className="flex items-center gap-2 mb-4"><Sparkles className="w-4 h-4 text-orange-400" /><h2 className="text-sm font-semibold">{t.domainsTitle}</h2></div>
            <div className="space-y-3">
              {domains.map((d) => (
                <div key={d.key}>
                  <div className="flex items-center justify-between mb-1">
                    <p className="text-sm text-slate-300">{d.label}</p>
                    <span className="text-xs font-mono text-orange-300">{Math.round(d.score)} · {level(d.score)}</span>
                  </div>
                  <div className="h-1.5 bg-navy-850/50 rounded-full overflow-hidden"><div className="h-full bg-orange-500 rounded-full" style={{ width: d.score + "%" }} /></div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <AssessmentInfoSection info={RISK_INFO} />
      </main>
    </div>
  );
}
