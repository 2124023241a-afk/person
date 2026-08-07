"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import AppHeader from "@/components/app-header";
import { bigFiveDimensions } from "@/lib/questions/big-five";
import { useI18n, useLang } from "@/lib/i18n";
import { BigFiveAssessment, HistoryData } from "@/lib/api-types";
import { ArrowRight } from "lucide-react";

const colors: Record<string, string> = {
  Openness: "#24b3a6",
  Conscientiousness: "#4cb782",
  Extraversion: "#f5a623",
  Agreeableness: "#e57cd8",
  "Emotional Stability": "#4da8da",
};

const zh = {
  latestReport: "最新报告",
  error: "无法加载历史记录。",
  takeAssessment: "去做测评",
  title: "大五人格历史",
  subtitle: "{n} 次测评 - OCEAN 模型",
  takeAgain: "再测一次",
  empty: "还没有完成的测评。",
  emptyLink: "去做大五人格测评",
  trend: "历次趋势",
  trendNote: "分数已归一化为 0-100。两次测评之间的小幅变化通常是测量噪声。",
  allAssessments: "全部测评",
  latestReportLink: "最新报告",
};

const en: typeof zh = {
  latestReport: "Latest Report",
  error: "Unable to load history.",
  takeAssessment: "Take the assessment",
  title: "Big Five History",
  subtitle: "{n} assessment{s} - OCEAN model",
  takeAgain: "Take Again",
  empty: "No completed assessments yet.",
  emptyLink: "Take the Big Five assessment",
  trend: "Trend Across Assessments",
  trendNote: "Scores are normalized to 0-100. Small changes between attempts are usually measurement noise.",
  allAssessments: "All Assessments",
  latestReportLink: "Latest Report",
};

const ja: typeof zh = {
  latestReport: "最新レポート",
  error: "履歴を読み込めませんでした。",
  takeAssessment: "評価を受ける",
  title: "ビッグファイブの履歴",
  subtitle: "{n}回の評価 - OCEANモデル",
  takeAgain: "もう一度受ける",
  empty: "完了した評価はまだありません。",
  emptyLink: "ビッグファイブ評価を受ける",
  trend: "評価間の推移",
  trendNote: "スコアは0-100に正規化されています。受験間の小さな変化は通常、測定ノイズです。",
  allAssessments: "すべての評価",
  latestReportLink: "最新レポート",
};

export default function BigFiveHistoryPage() {
  const t = useI18n(zh, en, ja);
  const zhMode = t === zh;
  const { lang } = useLang();
  const jaMode = lang === "ja";
  const [data, setData] = useState<HistoryData<BigFiveAssessment> | null>(null);

  useEffect(() => {
    fetch("/api/assessment/big-five/history").then(r => r.json()).then(d => setData(d)).catch(() => setData({ error: true } as unknown as HistoryData<BigFiveAssessment>));
  }, []);

  if (!data) return <div className="min-h-screen bg-navy-950 flex items-center justify-center"><div className="w-5 h-5 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin" /></div>;

  if ((data as unknown as { error?: boolean }).error || !data.assessments) {
    return <div className="min-h-screen bg-navy-950 text-white"><AppHeader showUser backTo="/dashboard" backLabel="Dashboard" /><div className="flex items-center justify-center" style={{ minHeight: "calc(100vh - 56px)" }}><div className="text-center"><p className="text-slate-400 mb-4">{t.error}</p><Link href="/assessment/big-five" className="text-indigo-400 hover:text-indigo-300">{t.takeAssessment}</Link></div></div></div>;
  }

  const assessments = data.assessments || [];
  const dimKey = (d: (typeof bigFiveDimensions)[number]) => (jaMode ? d.labelJa : zhMode ? d.labelZh : d.label);
  const chartData = [...assessments].reverse().map((a) => {
    const scores = a as unknown as Record<string, number>;
    const row: Record<string, number | string> = { date: new Date(a.createdAt).toLocaleDateString(undefined, { month: "short", day: "numeric" }) };
    bigFiveDimensions.forEach(d => {
      row[dimKey(d)] = Math.round((scores[d.key] || 3) * 20);
    });
    return row;
  });
  const sub = zhMode
    ? t.subtitle.replace("{n}", String(assessments.length))
    : t.subtitle.replace("{n}", String(assessments.length)).replace("{s}", assessments.length === 1 ? "" : "s");

  return (
    <div className="min-h-screen bg-navy-950 text-white">
      <AppHeader showUser backTo="/report/big-five/latest" backLabel={t.latestReport} />
      <main className="max-w-4xl mx-auto px-6 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-semibold mb-1">{t.title}</h1>
            <p className="text-sm text-slate-400">{sub}</p>
          </div>
          <Link href="/assessment/big-five" className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-md bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 hover:bg-indigo-500/20 transition-colors">{t.takeAgain}<ArrowRight className="w-3.5 h-3.5" /></Link>
        </div>

        {assessments.length === 0 ? (
          <div className="py-16 text-center text-slate-500 text-sm">{t.empty} <Link href="/assessment/big-five" className="text-indigo-400 hover:text-indigo-300">{t.emptyLink}</Link></div>
        ) : (
          <>
            {assessments.length > 1 && (
              <div className="mq-surface rounded-xl p-6 mb-8">
                <h2 className="text-sm font-semibold mb-6">{t.trend}</h2>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={chartData} margin={{ top: 5, right: 10, bottom: 5, left: -20 }}>
                    <CartesianGrid stroke="#24252a" />
                    <XAxis dataKey="date" tick={{ fill: "#9b9ca1", fontSize: 11 }} />
                    <YAxis domain={[0, 100]} tick={{ fill: "#9b9ca1", fontSize: 11 }} />
                    <Tooltip contentStyle={{ background: "#0d1220", border: "1px solid #24252a", borderRadius: 8, fontSize: 12 }} />
                    <Legend wrapperStyle={{ fontSize: 11 }} />
                    {bigFiveDimensions.map(d => <Line key={d.key} type="monotone" dataKey={dimKey(d)} name={dimKey(d)} stroke={colors[d.label]} strokeWidth={2} dot={{ r: 3 }} connectNulls />)}
                  </LineChart>
                </ResponsiveContainer>
                <p className="text-xs text-slate-500 text-center mt-3">{t.trendNote}</p>
              </div>
            )}

            <div className="space-y-3">
              <h2 className="text-sm font-semibold">{t.allAssessments}</h2>
              {assessments.map((a) => {
                const scores = a as unknown as Record<string, number>;
                return (
                  <div key={a.id} className="p-4 rounded-lg mq-surface">
                    <div className="flex items-center justify-between mb-3">
                      <p className="text-xs text-slate-400">{new Date(a.createdAt).toLocaleString()}</p>
                      <Link href="/report/big-five/latest" className="text-xs text-indigo-400 hover:text-indigo-300">{t.latestReportLink}</Link>
                    </div>
                    <div className="grid grid-cols-5 gap-2">
                      {bigFiveDimensions.map(d => {
                        const pct = Math.round((scores[d.key] || 3) * 20);
                        return (
                          <div key={d.key} className="rounded-lg bg-navy-850/50 border border-navy-800/50 p-2 text-center">
                            <p className="text-[10px] text-slate-500 truncate">{jaMode ? d.labelJa : zhMode ? d.labelZh : d.label}</p>
                            <p className="text-sm font-mono" style={{ color: colors[d.label] }}>{pct}%</p>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </>
        )}
      </main>
    </div>
  );
}
