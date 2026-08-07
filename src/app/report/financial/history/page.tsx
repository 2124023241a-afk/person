"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import AppHeader from "@/components/app-header";
import { useI18n } from "@/lib/i18n";
import { ArrowRight } from "lucide-react";
import { CartesianGrid, Legend, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

interface FinancialHistoryRow {
  id: string;
  bufferScore: number;
  cashflowScore: number;
  protectionScore: number;
  progressScore: number;
  financialHealthIndex: number;
  emergencyFundMonths: number;
  savingsRatePercent: number;
  debtToIncomePercent: number;
  monthlySurplusPercent: number;
  createdAt: string;
}

const zh = {
  latestReport: "最新报告",
  title: "财务健康历史",
  subtitle: "{n} 次评估 - 财务健康指数趋势",
  takeAgain: "重新评估",
  empty: "还没有完成的评估。",
  emptyLink: "去做财务健康评估",
  allAssessments: "全部评估",
  latestReportLink: "最新报告",
  index: "指数",
  buffer: "应急缓冲",
  cashflow: "现金流",
  protection: "保障",
  progress: "长期积累",
  trendTitle: "财务健康趋势",
};

const en: typeof zh = {
  latestReport: "Latest Report",
  title: "Financial Health History",
  subtitle: "{n} assessments - Financial Health Index trend",
  takeAgain: "Re-assess",
  empty: "No completed assessments yet.",
  emptyLink: "Take the Financial Health assessment",
  allAssessments: "All Assessments",
  latestReportLink: "Latest Report",
  index: "Index",
  buffer: "Buffer",
  cashflow: "Cashflow",
  protection: "Protection",
  progress: "Progress",
  trendTitle: "Financial Health Trend",
};

const ja: typeof zh = {
  latestReport: "最新レポート",
  title: "ファイナンシャルヘルス履歴",
  subtitle: "{n}回の評価 - 財務健全性指数の推移",
  takeAgain: "再評価",
  empty: "完了した評価はまだありません。",
  emptyLink: "評価を受ける",
  allAssessments: "すべての評価",
  latestReportLink: "最新レポート",
  index: "指数",
  buffer: "緊急余力",
  cashflow: "キャッシュフロー",
  protection: "保障",
  progress: "資産形成",
  trendTitle: "財務健全性の推移",
};

export default function FinancialHistoryPage() {
  const t = useI18n(zh, en, ja);
  const zhMode = t === zh;
  const [data, setData] = useState<{ assessments: FinancialHistoryRow[]; count: number } | null>(null);

  useEffect(() => {
    fetch("/api/assessment/financial/history").then((r) => r.json()).then((d) => setData(d)).catch(() => setData({ assessments: [], count: 0 }));
  }, []);

  if (!data) return <div className="min-h-screen bg-navy-950 flex items-center justify-center"><div className="w-5 h-5 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin" /></div>;

  const assessments = data.assessments || [];
  const sub = t.subtitle.replace("{n}", String(data.count || assessments.length));
  const chartData = assessments.slice(-12).map((a) => ({
    date: new Date(a.createdAt).toLocaleDateString(zhMode ? "zh-CN" : "en-US"),
    Index: Math.round(a.financialHealthIndex),
    Buffer: Math.round(a.bufferScore),
    Cashflow: Math.round(a.cashflowScore),
    Protection: Math.round(a.protectionScore),
    Progress: Math.round(a.progressScore),
  }));

  return (
    <div className="min-h-screen bg-navy-950 text-white">
      <AppHeader showUser backTo="/report/financial/latest" backLabel={t.latestReport} />
      <main className="max-w-4xl mx-auto px-6 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-semibold mb-1">{t.title}</h1>
            <p className="text-sm text-slate-400">{sub}</p>
          </div>
          <Link href="/assessment/financial" className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-md bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 hover:bg-emerald-500/20 transition-colors">{t.takeAgain}<ArrowRight className="w-3.5 h-3.5" /></Link>
        </div>

        {chartData.length > 1 && (
          <section className="mb-6 rounded-xl mq-surface p-5">
            <h2 className="text-sm font-semibold mb-4">{t.trendTitle}</h2>
            <ResponsiveContainer width="100%" height={260}>
              <LineChart data={chartData}>
                <CartesianGrid stroke="#24252a" strokeDasharray="3 3" />
                <XAxis dataKey="date" tick={{ fill: "#9b9ca1", fontSize: 10 }} />
                <YAxis domain={[0, 100]} tick={{ fill: "#9b9ca1", fontSize: 10 }} />
                <Tooltip contentStyle={{ backgroundColor: "#101321", border: "1px solid #2b2f3a", borderRadius: 12, fontSize: 12 }} />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <Line type="monotone" dataKey="Index" stroke="#10b981" strokeWidth={2.5} dot={false} />
                <Line type="monotone" dataKey="Buffer" stroke="#fbbf24" strokeWidth={1.5} dot={false} />
                <Line type="monotone" dataKey="Cashflow" stroke="#38bdf8" strokeWidth={1.5} dot={false} />
                <Line type="monotone" dataKey="Protection" stroke="#f472b6" strokeWidth={1.5} dot={false} />
                <Line type="monotone" dataKey="Progress" stroke="#a78bfa" strokeWidth={1.5} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </section>
        )}

        {assessments.length === 0 ? (
          <div className="py-16 text-center text-slate-500 text-sm">{t.empty} <Link href="/assessment/financial" className="text-emerald-400 hover:text-emerald-300">{t.emptyLink}</Link></div>
        ) : (
          <div className="space-y-3">
            <h2 className="text-sm font-semibold">{t.allAssessments}</h2>
            {assessments.map((a) => (
              <div key={a.id} className="p-4 rounded-lg mq-surface">
                <div className="flex items-center justify-between mb-3">
                  <p className="text-xs text-slate-400">{new Date(a.createdAt).toLocaleString()}</p>
                  <Link href="/report/financial/latest" className="text-xs text-emerald-400 hover:text-emerald-300">{t.latestReportLink}</Link>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                  {[
                    { label: t.index, value: Math.round(a.financialHealthIndex) },
                    { label: t.buffer, value: Math.round(a.bufferScore) },
                    { label: t.cashflow, value: Math.round(a.cashflowScore) },
                    { label: t.protection, value: Math.round(a.protectionScore) },
                    { label: t.progress, value: Math.round(a.progressScore) },
                  ].map((item) => (
                    <div key={item.label} className="rounded-lg bg-navy-850/50 border border-navy-800/50 p-2 text-center">
                      <p className="text-[10px] text-slate-500 truncate">{item.label}</p>
                      <p className="text-sm font-mono text-emerald-400">{item.value}</p>
                    </div>
                  ))}
                </div>
                <p className="text-[10px] text-slate-500 mt-3">Emergency {a.emergencyFundMonths}mo 路 Savings {a.savingsRatePercent}% 路 DTI {a.debtToIncomePercent}% 路 Surplus {a.monthlySurplusPercent}%</p>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
