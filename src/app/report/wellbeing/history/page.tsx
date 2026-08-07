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
  title: "压力与生活质量历史",
  subtitle: "{n} 次评估 - 生活质量趋势",
  takeAgain: "重新评估",
  empty: "还没有完成的评估。",
  emptyLink: "去做生活质量评估",
  allAssessments: "全部评估",
  latestReportLink: "最新报告",
  index: "生活质量",
  stress: "压力",
  satisfaction: "满意度",
  meaning: "意义感",
  emotion: "情绪平衡",
};

const en: typeof zh = {
  latestReport: "Latest Report",
  error: "Unable to load history.",
  takeAssessment: "Take the assessment",
  title: "Stress & Wellbeing History",
  subtitle: "{n} assessments - Wellbeing trend",
  takeAgain: "Re-assess",
  empty: "No completed assessments yet.",
  emptyLink: "Take the Wellbeing assessment",
  allAssessments: "All Assessments",
  latestReportLink: "Latest Report",
  index: "Wellbeing",
  stress: "Stress",
  satisfaction: "Satisfaction",
  meaning: "Meaning",
  emotion: "Emotion",
};

export default function WellbeingHistoryPage() {
  const t = useI18n(zh, en);
  const [data, setData] = useState<{ assessments: Array<{ id: string; wellbeingIndex: number; stressScore: number; satisfactionScore: number; meaningScore: number; emotionalBalance: number; createdAt: string }>; count: number } | null>(null);

  useEffect(() => {
    fetch("/api/assessment/wellbeing/history").then((r) => r.json()).then((d) => setData(d)).catch(() => setData({ assessments: [], count: 0 }));
  }, []);

  if (!data) return <div className="min-h-screen bg-navy-950 flex items-center justify-center"><div className="w-5 h-5 border-2 border-rose-500 border-t-transparent rounded-full animate-spin" /></div>;

  const assessments = data.assessments || [];
  const sub = t.subtitle.replace("{n}", String(data.count || assessments.length));

  return (
    <div className="min-h-screen bg-navy-950 text-white">
      <AppHeader showUser backTo="/report/wellbeing/latest" backLabel={t.latestReport} />
      <main className="max-w-4xl mx-auto px-6 py-8">
        <div className="flex items-center justify-between mb-8">
          <div><h1 className="text-2xl font-semibold mb-1">{t.title}</h1><p className="text-sm text-slate-400">{sub}</p></div>
          <Link href="/assessment/wellbeing" className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-md bg-rose-500/10 text-rose-400 border border-rose-500/20 hover:bg-rose-500/20 transition-colors">{t.takeAgain}<ArrowRight className="w-3.5 h-3.5" /></Link>
        </div>

        {assessments.length === 0 ? (
          <div className="py-16 text-center text-slate-500 text-sm">{t.empty} <Link href="/assessment/wellbeing" className="text-rose-400 hover:text-rose-300">{t.emptyLink}</Link></div>
        ) : (
          <div className="space-y-3">
            <h2 className="text-sm font-semibold">{t.allAssessments}</h2>
            {assessments.map((a) => (
              <div key={a.id} className="p-4 rounded-lg mq-surface">
                <div className="flex items-center justify-between mb-3">
                  <p className="text-xs text-slate-400">{new Date(a.createdAt).toLocaleString()}</p>
                  <Link href="/report/wellbeing/latest" className="text-xs text-rose-400 hover:text-rose-300">{t.latestReportLink}</Link>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                  {[
                    { label: t.index, value: Math.round(a.wellbeingIndex) },
                    { label: t.stress, value: Math.round(a.stressScore) },
                    { label: t.satisfaction, value: Math.round(a.satisfactionScore) },
                    { label: t.meaning, value: Math.round(a.meaningScore) },
                    { label: t.emotion, value: Math.round(a.emotionalBalance) },
                  ].map((item) => (
                    <div key={item.label} className="rounded-lg bg-navy-850/50 border border-navy-800/50 p-2 text-center">
                      <p className="text-[10px] text-slate-500 truncate">{item.label}</p>
                      <p className="text-sm font-mono text-rose-400">{item.value}</p>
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
