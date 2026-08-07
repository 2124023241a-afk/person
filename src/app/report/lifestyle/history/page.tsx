"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import AppHeader from "@/components/app-header";
import { useI18n } from "@/lib/i18n";
import { ArrowRight } from "lucide-react";
import { CartesianGrid, Legend, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

interface LifestyleHistoryRow {
  id: string;
  sleepScore: number;
  activityScore: number;
  recoveryScore: number;
  loadScore: number;
  energyIndex: number;
  metMinutes: number;
  sleepHours: number;
  stepsPerDay: number;
  workHours: number;
  createdAt: string;
}

const zh = {
  latestReport: "最新报告",
  error: "无法加载历史记录。",
  takeAssessment: "去做评估",
  title: "精力与生活方式历史",
  subtitle: "{n} 次评估 - 精力指数趋势",
  takeAgain: "重新评估",
  empty: "还没有完成的评估。",
  emptyLink: "去做精力评估",
  allAssessments: "全部评估",
  latestReportLink: "最新报告",
  energy: "精力指数",
  sleep: "睡眠",
  activity: "活动",
  recovery: "恢复",
  load: "负荷",
  trendTitle: "精力趋势",
};

const en: typeof zh = {
  latestReport: "Latest Report",
  error: "Unable to load history.",
  takeAssessment: "Take the assessment",
  title: "Energy & Lifestyle History",
  subtitle: "{n} assessments - Energy Index trend",
  takeAgain: "Re-assess",
  empty: "No completed assessments yet.",
  emptyLink: "Take the Energy assessment",
  allAssessments: "All Assessments",
  latestReportLink: "Latest Report",
  energy: "Energy",
  sleep: "Sleep",
  activity: "Activity",
  recovery: "Recovery",
  load: "Load",
  trendTitle: "Energy Trend",
};

export default function LifestyleHistoryPage() {
  const t = useI18n(zh, en);
  const zhMode = t === zh;
  const [data, setData] = useState<{ assessments: LifestyleHistoryRow[]; count: number } | null>(null);

  useEffect(() => {
    fetch("/api/assessment/lifestyle/history").then((r) => r.json()).then((d) => setData(d)).catch(() => setData({ assessments: [], count: 0 }));
  }, []);

  if (!data) return <div className="min-h-screen bg-navy-950 flex items-center justify-center"><div className="w-5 h-5 border-2 border-sky-500 border-t-transparent rounded-full animate-spin" /></div>;

  const assessments = data.assessments || [];
  const sub = t.subtitle.replace("{n}", String(data.count || assessments.length));
  const chartData = assessments.slice(-12).map((a) => ({
    date: new Date(a.createdAt).toLocaleDateString(zhMode ? "zh-CN" : "en-US"),
    Energy: Math.round(a.energyIndex),
    Sleep: Math.round(a.sleepScore),
    Activity: Math.round(a.activityScore),
    Recovery: Math.round(a.recoveryScore),
    Load: Math.round(a.loadScore),
  }));

  return (
    <div className="min-h-screen bg-navy-950 text-white">
      <AppHeader showUser backTo="/report/lifestyle/latest" backLabel={t.latestReport} />
      <main className="max-w-4xl mx-auto px-6 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-semibold mb-1">{t.title}</h1>
            <p className="text-sm text-slate-400">{sub}</p>
          </div>
          <Link href="/assessment/lifestyle" className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-md bg-sky-500/10 text-sky-400 border border-sky-500/20 hover:bg-sky-500/20 transition-colors">{t.takeAgain}<ArrowRight className="w-3.5 h-3.5" /></Link>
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
                <Line type="monotone" dataKey="Energy" stroke="#38bdf8" strokeWidth={2.5} dot={false} />
                <Line type="monotone" dataKey="Sleep" stroke="#43c9bc" strokeWidth={1.5} dot={false} />
                <Line type="monotone" dataKey="Activity" stroke="#34d399" strokeWidth={1.5} dot={false} />
                <Line type="monotone" dataKey="Recovery" stroke="#f472b6" strokeWidth={1.5} dot={false} />
                <Line type="monotone" dataKey="Load" stroke="#fbbf24" strokeWidth={1.5} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </section>
        )}

        {assessments.length === 0 ? (
          <div className="py-16 text-center text-slate-500 text-sm">{t.empty} <Link href="/assessment/lifestyle" className="text-sky-400 hover:text-sky-300">{t.emptyLink}</Link></div>
        ) : (
          <div className="space-y-3">
            <h2 className="text-sm font-semibold">{t.allAssessments}</h2>
            {assessments.map((a) => (
              <div key={a.id} className="p-4 rounded-lg mq-surface">
                <div className="flex items-center justify-between mb-3">
                  <p className="text-xs text-slate-400">{new Date(a.createdAt).toLocaleString()}</p>
                  <Link href="/report/lifestyle/latest" className="text-xs text-sky-400 hover:text-sky-300">{t.latestReportLink}</Link>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                  {[
                    { label: t.energy, value: Math.round(a.energyIndex) },
                    { label: t.sleep, value: Math.round(a.sleepScore) },
                    { label: t.activity, value: Math.round(a.activityScore) },
                    { label: t.recovery, value: Math.round(a.recoveryScore) },
                    { label: t.load, value: Math.round(a.loadScore) },
                  ].map((item) => (
                    <div key={item.label} className="rounded-lg bg-navy-850/50 border border-navy-800/50 p-2 text-center">
                      <p className="text-[10px] text-slate-500 truncate">{item.label}</p>
                      <p className="text-sm font-mono text-sky-400">{item.value}</p>
                    </div>
                  ))}
                </div>
                <p className="text-[10px] text-slate-500 mt-3">MET {a.metMinutes}min · Sleep {a.sleepHours}h · Steps {a.stepsPerDay} · Work {a.workHours}h</p>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
