"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import AppHeader from "@/components/app-header";
import { useI18n } from "@/lib/i18n";
import { CognitiveAssessment, HistoryData } from "@/lib/api-types";
import { ArrowRight } from "lucide-react";

const zh = {
  latestReport: "最新报告",
  error: "无法加载历史记录。",
  takeAssessment: "去做测评",
  title: "认知能力历史",
  subtitle: "{n} 次测评 - 推理 + 记忆 + 速度",
  takeAgain: "再测一次",
  empty: "还没有完成的测评。",
  emptyLink: "去做认知能力测评",
  trend: "历次趋势",
  trendNote: "练习效应可能抬高重测分数——上升趋势在意料之中，并不一定代表能力提升。",
  allAssessments: "全部测评",
  latestReportLink: "最新报告",
  overall: "总分",
  logic: "逻辑",
  memory: "记忆",
  memorySpan: "记忆广度",
  speed: "速度",
  verbal: "语言",
  numerical: "数理",
  memoryLine: "记忆（广度 × 10）",
};

const en: typeof zh = {
  latestReport: "Latest Report",
  error: "Unable to load history.",
  takeAssessment: "Take the assessment",
  title: "Cognitive Ability History",
  subtitle: "{n} assessment{s} - Reasoning + Memory + Speed",
  takeAgain: "Take Again",
  empty: "No completed assessments yet.",
  emptyLink: "Take the Cognitive Ability test",
  trend: "Trend Across Assessments",
  trendNote: "Practice effects can inflate retest scores - an improving trend is expected and does not necessarily mean higher ability.",
  allAssessments: "All Assessments",
  latestReportLink: "Latest Report",
  overall: "Overall",
  logic: "Logic",
  memory: "Memory",
  memorySpan: "Memory span",
  speed: "Speed",
  verbal: "Verbal",
  numerical: "Numerical",
  memoryLine: "Memory (span x10)",
};

const ja: typeof zh = {
  latestReport: "最新レポート",
  error: "履歴を読み込めませんでした。",
  takeAssessment: "評価を受ける",
  title: "認知能力の履歴",
  subtitle: "{n}回の評価 - 推理 + 記憶 + 速度",
  takeAgain: "もう一度受ける",
  empty: "完了した評価はまだありません。",
  emptyLink: "認知能力評価を受ける",
  trend: "評価間の推移",
  trendNote: "練習効果が再受験スコアを押し上げることがあります。上昇傾向は予想通りであり、能力の向上を必ずしも意味しません。",
  allAssessments: "すべての評価",
  latestReportLink: "最新レポート",
  overall: "総合",
  logic: "論理",
  memory: "記憶",
  memorySpan: "記憶スパン",
  speed: "速度",
  verbal: "言語",
  numerical: "数理",
  memoryLine: "記憶（スパン×10）",
};

export default function CognitiveHistoryPage() {
  const t = useI18n(zh, en, ja);
  const [data, setData] = useState<HistoryData<CognitiveAssessment> | null>(null);

  useEffect(() => {
    fetch("/api/assessment/cognitive/history").then(r => r.json()).then(d => setData(d)).catch(() => setData({ error: true } as unknown as HistoryData<CognitiveAssessment>));
  }, []);

  if (!data) return <div className="min-h-screen bg-navy-950 flex items-center justify-center"><div className="w-5 h-5 border-2 border-amber-500 border-t-transparent rounded-full animate-spin" /></div>;

  if ((data as unknown as { error?: boolean }).error || !data.assessments) {
    return <div className="min-h-screen bg-navy-950 text-white"><AppHeader showUser backTo="/dashboard" backLabel="Dashboard" /><div className="flex items-center justify-center" style={{ minHeight: "calc(100vh - 56px)" }}><div className="text-center"><p className="text-slate-400 mb-4">{t.error}</p><Link href="/assessment/cognitive" className="text-amber-400 hover:text-amber-300">{t.takeAssessment}</Link></div></div></div>;
  }

  const assessments = data.assessments || [];
  const chartData = [...assessments].reverse().map((a) => ({
    date: new Date(a.createdAt).toLocaleDateString(undefined, { month: "short", day: "numeric" }),
    overall: a.overallScore ?? 0,
    iq: a.iqEstimate ?? 70,
    logic: a.logicScore ?? 0,
    memory: (a.memorySpan ?? 0) * 10,
    speed: a.speedScore ?? 0,
  }));
  const sub = t.subtitle.replace("{n}", String(assessments.length)).replace("{s}", assessments.length === 1 ? "" : "s");

  return (
    <div className="min-h-screen bg-navy-950 text-white">
      <AppHeader showUser backTo="/report/cognitive/latest" backLabel={t.latestReport} />
      <main className="max-w-4xl mx-auto px-6 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-semibold mb-1">{t.title}</h1>
            <p className="text-sm text-slate-400">{sub}</p>
          </div>
          <Link href="/assessment/cognitive" className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-md bg-amber-500/10 text-amber-400 border border-amber-500/20 hover:bg-amber-500/20 transition-colors">{t.takeAgain}<ArrowRight className="w-3.5 h-3.5" /></Link>
        </div>

        {assessments.length === 0 ? (
          <div className="py-16 text-center text-slate-500 text-sm">{t.empty} <Link href="/assessment/cognitive" className="text-amber-400 hover:text-amber-300">{t.emptyLink}</Link></div>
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
                    <Line type="monotone" dataKey="overall" name={t.overall + " %"} stroke="#f5a623" strokeWidth={2} dot={{ r: 3 }} />
                    <Line type="monotone" dataKey="logic" name={t.logic} stroke="#24b3a6" strokeWidth={2} dot={{ r: 3 }} />
                    <Line type="monotone" dataKey="memory" name={t.memoryLine} stroke="#4cb782" strokeWidth={2} dot={{ r: 3 }} />
                    <Line type="monotone" dataKey="speed" name={t.speed} stroke="#4da8da" strokeWidth={2} dot={{ r: 3 }} />
                  </LineChart>
                </ResponsiveContainer>
                <p className="text-xs text-slate-500 text-center mt-3">{t.trendNote}</p>
              </div>
            )}

            <div className="space-y-3">
              <h2 className="text-sm font-semibold">{t.allAssessments}</h2>
              {assessments.map((a) => (
                <div key={a.id} className="p-4 rounded-lg mq-surface">
                  <div className="flex items-center justify-between mb-3">
                    <p className="text-xs text-slate-400">{new Date(a.createdAt).toLocaleString()}</p>
                    <Link href="/report/cognitive/latest" className="text-xs text-amber-400 hover:text-amber-300">{t.latestReportLink}</Link>
                  </div>
                  <div className="grid grid-cols-6 gap-2">
                    <div className="rounded-lg bg-navy-850/50 border border-navy-800/50 p-2 text-center"><p className="text-[10px] text-slate-500">{t.overall}</p><p className="text-sm font-mono text-amber-400">{a.overallScore ?? 0}%</p></div>
                    <div className="rounded-lg bg-navy-850/50 border border-navy-800/50 p-2 text-center"><p className="text-[10px] text-slate-500">{t.logic}</p><p className="text-sm font-mono text-indigo-400">{a.logicCorrect}/{a.logicTotal}</p></div>
                    <div className="rounded-lg bg-navy-850/50 border border-navy-800/50 p-2 text-center"><p className="text-[10px] text-slate-500">{t.memorySpan}</p><p className="text-sm font-mono text-emerald-400">{a.memorySpan}/{a.memoryBackwardSpan || 0}</p></div>
                    <div className="rounded-lg bg-navy-850/50 border border-navy-800/50 p-2 text-center"><p className="text-[10px] text-slate-500">{t.speed}</p><p className="text-sm font-mono text-blue-400">{a.speedCorrect}/{a.speedTotal}</p></div>
                    <div className="rounded-lg bg-navy-850/50 border border-navy-800/50 p-2 text-center"><p className="text-[10px] text-slate-500">{t.verbal}</p><p className="text-sm font-mono text-slate-300">{a.verbalCorrect}/{a.verbalTotal}</p></div>
                    <div className="rounded-lg bg-navy-850/50 border border-navy-800/50 p-2 text-center"><p className="text-[10px] text-slate-500">{t.numerical}</p><p className="text-sm font-mono text-slate-300">{a.numericalCorrect}/{a.numericalTotal}</p></div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </main>
    </div>
  );
}
