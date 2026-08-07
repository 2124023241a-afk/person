"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import AppHeader from "@/components/app-header";
import AssessmentInfoSection from "@/components/assessment-info-section";
import QualityWarning from "@/components/quality-warning";
import ReportSummary, { ReportSummaryItem } from "@/components/report-summary";
import { SJT_INFO } from "@/lib/assessment-info";
import { useI18n } from "@/lib/i18n";
import { SjtLatestData } from "@/lib/api-types";
import { History, Printer, RotateCcw, Sparkles, Target } from "lucide-react";

const zh = {
  dashboard: "返回",
  title: "工作情境判断报告",
  subtitle: "你在真实工作情境中的选择倾向",
  print: "打印",
  history: "历史",
  retake: "重测",
  overallTitle: "情境判断总分",
  domainsTitle: "六类情境表现",
  strengthsTitle: "优势情境",
  gapsTitle: "待提升情境",
  summaryTitle: "执行摘要",
  summaryOverall: "总分",
  summaryStrength: "优势情境",
  summaryGap: "待提升情境",
  summaryNote: "情境判断测的是当前行为倾向，结合真实工作反馈持续校准。",
  communication: "沟通表达",
  conflict: "冲突处理",
  execution: "执行推进",
  collaboration: "团队协作",
  customer: "客户应对",
  delegation: "授权分工",
  noAssessment: "未找到评估记录。",
  takeAssessment: "去做评估",
};

const en: typeof zh = {
  dashboard: "Dashboard",
  title: "Workplace Situational Judgment Report",
  subtitle: "How you tend to choose in real work situations",
  print: "Print",
  history: "History",
  retake: "Retake",
  overallTitle: "SJT Overall",
  domainsTitle: "Six Situation Domains",
  strengthsTitle: "Situation Strengths",
  gapsTitle: "Situations to Develop",
  summaryTitle: "Executive Summary",
  summaryOverall: "Overall",
  summaryStrength: "Strongest Domain",
  summaryGap: "To Develop",
  summaryNote: "SJT reflects current behavior tendencies; keep calibrating with real-work feedback.",
  communication: "Communication",
  conflict: "Conflict",
  execution: "Execution",
  collaboration: "Collaboration",
  customer: "Customer",
  delegation: "Delegation",
  noAssessment: "No assessment found.",
  takeAssessment: "Take the assessment",
};

export default function SjtReport() {
  const t = useI18n(zh, en);
  const [data, setData] = useState<SjtLatestData | { error: string } | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/assessment/sjt/latest").then((r) => r.json()).then((d) => {
      setData(d);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  if (loading) return <div className="min-h-screen bg-navy-950 flex items-center justify-center"><div className="w-5 h-5 border-2 border-amber-500 border-t-transparent rounded-full animate-spin" /></div>;

  if (!data || "error" in data) {
    return <div className="min-h-screen bg-navy-950 text-white"><AppHeader showUser backTo="/dashboard" backLabel={t.dashboard} /><div className="flex items-center justify-center" style={{ minHeight: "calc(100vh - 56px)" }}><div className="text-center"><p className="text-slate-400 mb-4">{data?.error || t.noAssessment}</p><Link href="/assessment/sjt" className="text-amber-400 hover:text-amber-300">{t.takeAssessment}</Link></div></div></div>;
  }

  const c = data.current;
  const domains = [
    { key: "communication", label: t.communication, score: c.communicationScore },
    { key: "conflict", label: t.conflict, score: c.conflictScore },
    { key: "execution", label: t.execution, score: c.executionScore },
    { key: "collaboration", label: t.collaboration, score: c.collaborationScore },
    { key: "customer", label: t.customer, score: c.customerScore },
    { key: "delegation", label: t.delegation, score: c.delegationScore },
  ];
  const sorted = [...domains].sort((a, b) => b.score - a.score);
  const strengths = sorted.filter((d) => d.score >= 50).slice(0, 2);
  const gaps = sorted.slice().reverse().filter((d) => d.score < 50).slice(0, 2);
  const summaryItems: ReportSummaryItem[] = [
    { label: t.summaryOverall, value: `${Math.round(c.overallScore)}%`, tone: c.overallScore >= 70 ? "good" : "warn" },
    { label: t.summaryStrength, value: strengths[0]?.label || "—", tone: "good" },
    { label: t.summaryGap, value: gaps[0]?.label || "—", tone: "warn" },
  ];

  return (
    <div className="min-h-screen bg-navy-950 text-white">
      <AppHeader showUser backTo="/dashboard" backLabel={t.dashboard} />
      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8 animate-fade-in">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-8">
          <div><h1 className="text-2xl font-semibold mb-1">{t.title}</h1><p className="text-sm text-slate-400">{t.subtitle}</p></div>
          <div className="flex items-center gap-3">
            <button onClick={() => window.print()} className="no-print inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-md bg-slate-500/10 text-slate-400 border border-slate-500/20 hover:bg-slate-500/20 transition-colors"><Printer className="w-3.5 h-3.5" />{t.print}</button>
            <Link href="/report/sjt/history" className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-md bg-slate-500/10 text-slate-400 border border-slate-500/20 hover:bg-slate-500/20 transition-colors"><History className="w-3.5 h-3.5" />{t.history}</Link>
            <Link href="/assessment/sjt" className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-md bg-amber-500/10 text-amber-400 border border-amber-500/20 hover:bg-amber-500/20 transition-colors"><RotateCcw className="w-3.5 h-3.5" />{t.retake}</Link>
          </div>
        </div>

        <QualityWarning warnings={data.quality?.warnings || []} />

        <ReportSummary title={t.summaryTitle} items={summaryItems} note={t.summaryNote} />

        <section className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-8">
          <div className="rounded-2xl border border-amber-500/25 bg-gradient-to-br from-amber-500/10 to-transparent p-6">
            <div className="flex items-center gap-2 mb-3"><Target className="w-4 h-4 text-amber-400" /><p className="text-xs text-slate-400">{t.overallTitle}</p></div>
            <p className="text-5xl font-bold text-amber-400">{Math.round(c.overallScore)}<span className="text-sm text-slate-500 font-medium">%</span></p>
            <div className="h-2 bg-navy-850/50 rounded-full overflow-hidden mt-4"><div className="h-full bg-amber-500 rounded-full" style={{ width: c.overallScore + "%" }} /></div>
          </div>
          <div className="lg:col-span-2 rounded-2xl mq-surface p-6">
            <div className="flex items-center gap-2 mb-4"><Sparkles className="w-4 h-4 text-amber-400" /><h2 className="text-sm font-semibold">{t.domainsTitle}</h2></div>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {domains.map((d) => (
                <div key={d.key} className="rounded-xl bg-navy-950/60 border border-navy-800/50 p-3">
                  <div className="flex items-center justify-between mb-1.5">
                    <p className="text-[10px] text-slate-400 truncate">{d.label}</p>
                    <span className="text-[10px] font-mono text-amber-400">{Math.round(d.score)}</span>
                  </div>
                  <div className="h-1.5 bg-navy-850/50 rounded-full overflow-hidden"><div className="h-full bg-amber-500 rounded-full" style={{ width: d.score + "%" }} /></div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {(strengths.length > 0 || gaps.length > 0) && (
          <section className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
            {strengths.length > 0 && (
              <div className="rounded-2xl border border-emerald-500/20 bg-emerald-500/5 p-5">
                <h2 className="text-sm font-semibold mb-3">{t.strengthsTitle}</h2>
                <div className="flex flex-wrap gap-2">{strengths.map((d) => <span key={d.key} className="text-[10px] px-2.5 py-1 rounded-md bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">{d.label}</span>)}</div>
              </div>
            )}
            {gaps.length > 0 && (
              <div className="rounded-2xl border border-amber-500/20 bg-amber-500/5 p-5">
                <h2 className="text-sm font-semibold mb-3">{t.gapsTitle}</h2>
                <div className="flex flex-wrap gap-2">{gaps.map((d) => <span key={d.key} className="text-[10px] px-2.5 py-1 rounded-md bg-amber-500/10 text-amber-400 border border-amber-500/20">{d.label}</span>)}</div>
              </div>
            )}
          </section>
        )}

        <AssessmentInfoSection info={SJT_INFO} />
      </main>
    </div>
  );
}
