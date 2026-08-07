"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import AppHeader from "@/components/app-header";
import AssessmentInfoSection from "@/components/assessment-info-section";
import AddGoalButton from "@/components/add-goal-button";
import QualityWarning from "@/components/quality-warning";
import ReportSummary, { ReportSummaryItem } from "@/components/report-summary";
import { FINANCIAL_INFO } from "@/lib/assessment-info";
import { useI18n } from "@/lib/i18n";
import { FinancialLatestData } from "@/lib/api-types";
import { Gauge, History, PiggyBank, Printer, RotateCcw, ShieldCheck, Sparkles, TrendingUp } from "lucide-react";

const zh = {
  dashboard: "返回",
  title: "财务健康报告",
  subtitle: "现实指标与常见财务健康基准",
  print: "打印",
  history: "历史",
  retake: "重新评估",
  indexTitle: "财务健康指数",
  indexDesc: "由应急缓冲、现金流、保障与长期积累加权计算，0-100 分。",
  pillarsTitle: "四项定量维度",
  buffer: "应急缓冲",
  cashflow: "现金流",
  protection: "保障",
  progress: "长期积累",
  referenceTitle: "现实参考指标",
  referenceNote: "对照 3-6 个月应急储备、20% 储蓄率、50% 以下负债收入比等常见财务健康参考值。",
  metric: "指标",
  value: "你的数值",
  benchmark: "参考结论",
  emergencyFund: "应急储备",
  savingsRate: "储蓄率",
  debtToIncome: "负债收入比",
  monthlySurplus: "每月结余",
  statusOk: "达标",
  statusNear: "接近",
  statusLow: "偏低",
  statusHigh: "偏高",
  actionsTitle: "优先改进建议",
  noAssessment: "未找到评估记录。",
  takeAssessment: "去做评估",
  summaryTitle: "执行摘要",
  summaryIndex: "财务健康指数",
  summaryBuffer: "应急缓冲",
  summaryCashflow: "现金流",
  summaryImprove: "优先改进",
  summaryNote: "把优先改进建议加入成长目标，下一轮评估时对比变化。",
  qualityTitle: "回答质量提示",
};

const en: typeof zh = {
  dashboard: "Dashboard",
  title: "Financial Health Report",
  subtitle: "Real-world metrics vs common financial-health benchmarks",
  print: "Print",
  history: "History",
  retake: "Re-assess",
  indexTitle: "Financial Health Index",
  indexDesc: "Weighted from buffer, cashflow, protection, and progress on a 0-100 scale.",
  pillarsTitle: "Four Quantitative Dimensions",
  buffer: "Buffer",
  cashflow: "Cashflow",
  protection: "Protection",
  progress: "Progress",
  referenceTitle: "Real-World Reference Metrics",
  referenceNote: "Compared with common reference ranges such as 3-6 months of emergency savings, a 20% savings rate, and a debt-to-income ratio below 50%.",
  metric: "Metric",
  value: "Your value",
  benchmark: "Reference",
  emergencyFund: "Emergency fund",
  savingsRate: "Savings rate",
  debtToIncome: "Debt-to-income",
  monthlySurplus: "Monthly surplus",
  statusOk: "On target",
  statusNear: "Near target",
  statusLow: "Below",
  statusHigh: "Elevated",
  actionsTitle: "Priority Improvements",
  noAssessment: "No assessment found.",
  takeAssessment: "Take the assessment",
  summaryTitle: "Executive Summary",
  summaryIndex: "Financial Health Index",
  summaryBuffer: "Buffer",
  summaryCashflow: "Cashflow",
  summaryImprove: "Top Improvement",
  summaryNote: "Add the priority improvement to your goals and compare the change on your next assessment.",
  qualityTitle: "Response Quality",
};

const ja: typeof zh = {
  dashboard: "戻る",
  title: "ファイナンシャルヘルスレポート",
  subtitle: "現実の指標と一般的な財務健全性の基準",
  print: "印刷",
  history: "履歴",
  retake: "再評価",
  indexTitle: "財務健全性指数",
  indexDesc: "緊急余力・キャッシュフロー・保障・長期的な資産形成を加重した0-100の指標です。",
  pillarsTitle: "4つの定量指標",
  buffer: "緊急余力",
  cashflow: "キャッシュフロー",
  protection: "保障",
  progress: "資産形成",
  referenceTitle: "現実の参考指標",
  referenceNote: "3〜6ヶ月分の緊急資金、貯蓄率20%、負債収入比率50%未満などの一般的な基準と比較します。",
  metric: "指標",
  value: "あなたの値",
  benchmark: "基準",
  emergencyFund: "緊急資金",
  savingsRate: "貯蓄率",
  debtToIncome: "負債収入比率",
  monthlySurplus: "毎月の余剰",
  statusOk: "達成",
  statusNear: "接近",
  statusLow: "低め",
  statusHigh: "高め",
  actionsTitle: "優先的な改善",
  noAssessment: "評価が見つかりません。",
  takeAssessment: "評価を受ける",
  summaryTitle: "エグゼクティブサマリー",
  summaryIndex: "財務健全性指数",
  summaryBuffer: "緊急余力",
  summaryCashflow: "キャッシュフロー",
  summaryImprove: "優先改善",
  summaryNote: "改善項目を目標に追加し、次回の評価で変化を比較してください。",
  qualityTitle: "回答品質",
};

const pillarMeta = [
  { key: "buffer", scoreKey: "bufferScore", icon: <PiggyBank className="w-4 h-4" />, accent: "text-amber-400 bg-amber-500/15", bar: "bg-amber-500" },
  { key: "cashflow", scoreKey: "cashflowScore", icon: <Gauge className="w-4 h-4" />, accent: "text-sky-400 bg-sky-500/15", bar: "bg-sky-500" },
  { key: "protection", scoreKey: "protectionScore", icon: <ShieldCheck className="w-4 h-4" />, accent: "text-pink-400 bg-pink-500/15", bar: "bg-pink-500" },
  { key: "progress", scoreKey: "progressScore", icon: <TrendingUp className="w-4 h-4" />, accent: "text-violet-400 bg-violet-500/15", bar: "bg-violet-500" },
] as const;

export default function FinancialReport() {
  const t = useI18n(zh, en, ja);
  const zhMode = t === zh;
  const [data, setData] = useState<FinancialLatestData | { error: string } | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/assessment/financial/latest").then((r) => r.json()).then((d) => {
      setData(d);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  if (loading) return <div className="min-h-screen bg-navy-950 flex items-center justify-center"><div className="w-5 h-5 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin" /></div>;

  if (!data || "error" in data) {
    return <div className="min-h-screen bg-navy-950 text-white"><AppHeader showUser backTo="/dashboard" backLabel={t.dashboard} /><div className="flex items-center justify-center" style={{ minHeight: "calc(100vh - 56px)" }}><div className="text-center"><p className="text-slate-400 mb-4">{data?.error || t.noAssessment}</p><Link href="/assessment/financial" className="text-emerald-400 hover:text-emerald-300">{t.takeAssessment}</Link></div></div></div>;
  }

  const c = data.current;
  const rows = [
    { label: t.emergencyFund, value: `${c.emergencyFundMonths} months`, status: c.emergencyFundMonths >= 6 ? "ok" : c.emergencyFundMonths >= 3 ? "near" : "low" },
    { label: t.savingsRate, value: `${c.savingsRatePercent}%`, status: c.savingsRatePercent >= 20 ? "ok" : c.savingsRatePercent >= 10 ? "near" : "low" },
    { label: t.debtToIncome, value: `${c.debtToIncomePercent}%`, status: c.debtToIncomePercent <= 30 ? "ok" : c.debtToIncomePercent <= 50 ? "near" : "high" },
    { label: t.monthlySurplus, value: `${c.monthlySurplusPercent}%`, status: c.monthlySurplusPercent >= 20 ? "ok" : c.monthlySurplusPercent >= 10 ? "near" : "low" },
  ];
  const statusLabel = (s: string) => s === "ok" ? t.statusOk : s === "near" ? t.statusNear : s === "high" ? t.statusHigh : t.statusLow;
  const statusColor = (s: string) => s === "ok" ? "text-emerald-400 border-emerald-500/25 bg-emerald-500/10" : s === "near" ? "text-amber-400 border-amber-500/25 bg-amber-500/10" : "text-red-400 border-red-500/25 bg-red-500/10";

  const sorted = [...pillarMeta].sort((a, b) => (c[a.scoreKey] || 0) - (c[b.scoreKey] || 0));
  const actions = sorted.slice(0, 2).map((p) => {
    if (p.key === "buffer") return zhMode ? "把应急储备补齐到至少 3 个月支出，并控制在 6 个月内完成；优先减少高息负债。" : "Build emergency savings to at least 3 months of expenses within 6 months, and pay down high-interest debt first.";
    if (p.key === "cashflow") return zhMode ? "连续 30 天记账，设定固定转账的储蓄计划，把每月结余提高到收入的 10%-20%。" : "Track spending for 30 days, automate a fixed transfer, and raise monthly surplus to 10-20% of income.";
    if (p.key === "protection") return zhMode ? "检查医疗、意外与责任保障，写一份 3 行应急计划，覆盖主要收入中断场景。" : "Review health, accident, and liability coverage, then write a three-line contingency plan for major income disruption.";
    return zhMode ? "为退休与长期目标各设一个账户，每季度检视一次资产配置，避免过度集中。" : "Create separate accounts for retirement and long-term goals, review allocation quarterly, and avoid concentration risk.";
  });
  const diff = (key: "bufferScore" | "cashflowScore" | "protectionScore" | "progressScore" | "financialHealthIndex") =>
    data.previous ? Math.round(c[key] - (data.previous[key] as number)) : null;
  const summaryItems: ReportSummaryItem[] = [
    { label: t.summaryIndex, value: `${Math.round(c.financialHealthIndex)}/100`, tone: c.financialHealthIndex >= 70 ? "good" : c.financialHealthIndex >= 45 ? "info" : "warn" },
    { label: t.summaryBuffer, value: `${Math.round(c.bufferScore)}`, tone: c.bufferScore >= 70 ? "good" : c.bufferScore >= 45 ? "info" : "warn" },
    { label: t.summaryCashflow, value: `${Math.round(c.cashflowScore)}`, tone: c.cashflowScore >= 70 ? "good" : c.cashflowScore >= 45 ? "info" : "warn" },
    { label: t.summaryImprove, value: actions[0] || "–", tone: "info" },
  ];

  return (
    <div className="min-h-screen bg-navy-950 text-white">
      <AppHeader showUser backTo="/dashboard" backLabel={t.dashboard} />
      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8 animate-fade-in">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-8">
          <div><h1 className="text-2xl font-semibold mb-1">{t.title}</h1><p className="text-sm text-slate-400">{t.subtitle}</p></div>
          <div className="flex items-center gap-3">
            <button onClick={() => window.print()} className="no-print inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-md bg-slate-500/10 text-slate-400 border border-slate-500/20 hover:bg-slate-500/20 transition-colors"><Printer className="w-3.5 h-3.5" />{t.print}</button>
            <Link href="/report/financial/history" className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-md bg-slate-500/10 text-slate-400 border border-slate-500/20 hover:bg-slate-500/20 transition-colors"><History className="w-3.5 h-3.5" />{t.history}</Link>
            <Link href="/assessment/financial" className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-md bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 hover:bg-emerald-500/20 transition-colors"><RotateCcw className="w-3.5 h-3.5" />{t.retake}</Link>
          </div>
        </div>

        <ReportSummary title={t.summaryTitle} items={summaryItems} note={t.summaryNote} />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-10">
          <div className="bg-navy-900/80 border border-emerald-500/25 rounded-xl p-6">
            <p className="text-xs text-slate-400 uppercase tracking-wider mb-3">{t.indexTitle}</p>
            <div className="flex items-end gap-3 mb-3">
              <p className="text-5xl font-bold text-emerald-400">{Math.round(c.financialHealthIndex)}</p>
              {diff("financialHealthIndex") !== null && (
                <span className={"text-xs font-mono mb-1.5 " + ((diff("financialHealthIndex") || 0) >= 0 ? "text-emerald-400" : "text-red-400")}>
                  {(diff("financialHealthIndex") || 0) >= 0 ? "+" : ""}{diff("financialHealthIndex")}
                </span>
              )}
            </div>
            <div className="h-2.5 bg-navy-850/50 rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 rounded-full" style={{ width: c.financialHealthIndex + "%" }} />
            </div>
            <p className="text-[10px] text-slate-500 mt-3">{t.indexDesc}</p>
          </div>
          <div className="lg:col-span-2 grid grid-cols-2 gap-3">
            {pillarMeta.map((p) => (
              <div key={p.key} className="p-4 rounded-xl mq-surface">
                <div className="flex items-center gap-2 mb-3">
                  <div className={"w-8 h-8 rounded-lg flex items-center justify-center " + p.accent}>{p.icon}</div>
                  <span className="text-sm font-semibold">{t[p.key]}</span>
                  <span className="ml-auto flex items-center gap-1.5">
                    <span className="text-xs font-mono text-slate-300">{Math.round(c[p.scoreKey] || 0)}</span>
                    {diff(p.scoreKey) !== null && (
                      <span className={"text-[10px] font-mono " + ((diff(p.scoreKey) || 0) >= 0 ? "text-emerald-400" : "text-red-400")}>
                        {(diff(p.scoreKey) || 0) >= 0 ? "+" : ""}{diff(p.scoreKey)}
                      </span>
                    )}
                  </span>
                </div>
                <div className="h-1.5 bg-navy-850/50 rounded-full overflow-hidden">
                  <div className={"h-full rounded-full " + p.bar} style={{ width: (c[p.scoreKey] || 0) + "%" }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        <section className="mb-10">
          <div className="flex items-center gap-2 mb-1">
            <Sparkles className="w-4 h-4 text-emerald-400" />
            <h2 className="text-sm font-semibold">{t.referenceTitle}</h2>
          </div>
          <p className="text-xs text-slate-500 mb-5">{t.referenceNote}</p>
          <div className="overflow-x-auto rounded-xl border border-navy-800/50">
            <table className="w-full text-xs">
              <thead>
                <tr className="bg-navy-900/80 text-slate-500">
                  <th className="text-left px-4 py-3 font-medium">{t.metric}</th>
                  <th className="text-left px-4 py-3 font-medium">{t.value}</th>
                  <th className="text-left px-4 py-3 font-medium">{t.benchmark}</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr key={row.label} className="border-t border-navy-800/50 bg-navy-900/50">
                    <td className="px-4 py-3 text-slate-300">{row.label}</td>
                    <td className="px-4 py-3 text-slate-200 font-mono">{row.value}</td>
                    <td className="px-4 py-3"><span className={"inline-flex items-center px-2 py-0.5 rounded-full border " + statusColor(row.status)}>{statusLabel(row.status)}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <QualityWarning warnings={data.quality?.warnings || []} />

        <section className="mb-10">
          <h2 className="text-sm font-semibold mb-4">{t.actionsTitle}</h2>
          <div className="space-y-2">
            {actions.map((a, i) => (
              <div key={i} className="flex items-start gap-3 p-4 rounded-xl mq-surface">
                <span className="w-6 h-6 rounded-lg bg-emerald-500/15 text-emerald-400 text-[10px] font-bold flex items-center justify-center shrink-0">{i + 1}</span>
                <p className="flex-1 text-xs text-slate-300 leading-relaxed">{a}</p>
                <AddGoalButton title={a} className="shrink-0" />
              </div>
            ))}
          </div>
        </section>

        <AssessmentInfoSection info={FINANCIAL_INFO} />
      </main>
    </div>
  );
}
