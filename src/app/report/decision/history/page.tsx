"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import AppHeader from "@/components/app-header";
import { useI18n } from "@/lib/i18n";
import { ArrowRight } from "lucide-react";

const zh = {
  latestReport: "最新报告",
  error: "无法加载历史记录。",
  takeAssessment: "去做评估",
  title: "决策校准历史",
  subtitle: "{n} 次评估 - 决策质量趋势",
  takeAgain: "重新评估",
  empty: "还没有完成的评估。",
  emptyLink: "去做决策评估",
  allAssessments: "全部评估",
  latestReportLink: "最新报告",
  index: "决策质量",
  accuracy: "准确率",
  calibration: "校准度",
  time: "长期偏好",
};

const en: typeof zh = {
  latestReport: "Latest Report",
  error: "Unable to load history.",
  takeAssessment: "Take the assessment",
  title: "Decision Calibration History",
  subtitle: "{n} assessments - Decision quality trend",
  takeAgain: "Re-assess",
  empty: "No completed assessments yet.",
  emptyLink: "Take the Decision assessment",
  allAssessments: "All Assessments",
  latestReportLink: "Latest Report",
  index: "Decision",
  accuracy: "Accuracy",
  calibration: "Calibration",
  time: "Long-term",
};

export default function DecisionHistoryPage() {
  const t = useI18n(zh, en);
  const [data, setData] = useState<{ assessments: Array<{ id: string; accuracy: number; calibrationScore: number; timePreferenceScore: number; decisionIndex: number; createdAt: string }>; count: number } | null>(null);

  useEffect(() => {
    fetch("/api/assessment/decision/history").then((r) => r.json()).then((d) => setData(d)).catch(() => setData({ assessments: [], count: 0 }));
  }, []);

  if (!data) return <div className="min-h-screen bg-navy-950 flex items-center justify-center"><div className="w-5 h-5 border-2 border-violet-500 border-t-transparent rounded-full animate-spin" /></div>;

  const assessments = data.assessments || [];
  const sub = t.subtitle.replace("{n}", String(data.count || assessments.length));

  return (
    <div className="min-h-screen bg-navy-950 text-white">
      <AppHeader showUser backTo="/report/decision/latest" backLabel={t.latestReport} />
      <main className="max-w-4xl mx-auto px-6 py-8">
        <div className="flex items-center justify-between mb-8">
          <div><h1 className="text-2xl font-semibold mb-1">{t.title}</h1><p className="text-sm text-slate-400">{sub}</p></div>
          <Link href="/assessment/decision" className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-md bg-violet-500/10 text-violet-400 border border-violet-500/20 hover:bg-violet-500/20 transition-colors">{t.takeAgain}<ArrowRight className="w-3.5 h-3.5" /></Link>
        </div>

        {assessments.length === 0 ? (
          <div className="py-16 text-center text-slate-500 text-sm">{t.empty} <Link href="/assessment/decision" className="text-violet-400 hover:text-violet-300">{t.emptyLink}</Link></div>
        ) : (
          <div className="space-y-3">
            <h2 className="text-sm font-semibold">{t.allAssessments}</h2>
            {assessments.map((a) => (
              <div key={a.id} className="p-4 rounded-lg mq-surface">
                <div className="flex items-center justify-between mb-3">
                  <p className="text-xs text-slate-400">{new Date(a.createdAt).toLocaleString()}</p>
                  <Link href="/report/decision/latest" className="text-xs text-violet-400 hover:text-violet-300">{t.latestReportLink}</Link>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {[
                    { label: t.index, value: Math.round(a.decisionIndex) },
                    { label: t.accuracy, value: Math.round(a.accuracy) + "%" },
                    { label: t.calibration, value: Math.round(a.calibrationScore) },
                    { label: t.time, value: Math.round(a.timePreferenceScore) + "%" },
                  ].map((item) => (
                    <div key={item.label} className="rounded-lg bg-navy-850/50 border border-navy-800/50 p-2 text-center">
                      <p className="text-[10px] text-slate-500 truncate">{item.label}</p>
                      <p className="text-sm font-mono text-violet-400">{item.value}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
