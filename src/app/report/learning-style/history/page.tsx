"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import AppHeader from "@/components/app-header";
import { useI18n } from "@/lib/i18n";
import { ArrowRight } from "lucide-react";

const zh = {
  latestReport: "最新报告",
  error: "无法加载历史记录。",
  takeAssessment: "去做测试",
  title: "感官学习风格历史",
  subtitle: "{n} 次测试 - 通道偏好趋势",
  takeAgain: "重新测试",
  empty: "还没有完成的测试。",
  emptyLink: "去做感官学习风格测试",
  allAssessments: "全部测试",
  latestReportLink: "最新报告",
  visual: "视觉",
  auditory: "听觉",
  kinesthetic: "动觉",
};

const en: typeof zh = {
  latestReport: "Latest Report",
  error: "Unable to load history.",
  takeAssessment: "Take the test",
  title: "Sensory Learning Style History",
  subtitle: "{n} assessments - Channel preference trend",
  takeAgain: "Re-test",
  empty: "No completed assessments yet.",
  emptyLink: "Take the Sensory Learning Style test",
  allAssessments: "All Assessments",
  latestReportLink: "Latest Report",
  visual: "Visual",
  auditory: "Auditory",
  kinesthetic: "Kinesthetic",
};

const ja: typeof zh = {
  latestReport: "最新レポート",
  error: "履歴を読み込めませんでした。",
  takeAssessment: "テストを受ける",
  title: "感覚学習スタイルの履歴",
  subtitle: "{n}回のテスト - チャネル選好の推移",
  takeAgain: "もう一度受ける",
  empty: "完了したテストはまだありません。",
  emptyLink: "感覚学習スタイルテストを受ける",
  allAssessments: "すべてのテスト",
  latestReportLink: "最新レポート",
  visual: "視覚",
  auditory: "聴覚",
  kinesthetic: "身体感覚",
};

export default function LearningStyleHistoryPage() {
  const t = useI18n(zh, en, ja);
  const [data, setData] = useState<{ assessments: Array<{ id: string; visualScore: number; auditoryScore: number; kinestheticScore: number; type: string; createdAt: string }>; count: number } | null>(null);

  useEffect(() => {
    fetch("/api/assessment/learning-style/history").then((r) => r.json()).then((d) => setData(d)).catch(() => setData({ assessments: [], count: 0 }));
  }, []);

  if (!data) return <div className="min-h-screen bg-navy-950 flex items-center justify-center"><div className="w-5 h-5 border-2 border-teal-500 border-t-transparent rounded-full animate-spin" /></div>;
  const assessments = data.assessments || [];
  const sub = t.subtitle.replace("{n}", String(data.count || assessments.length));

  return (
    <div className="min-h-screen bg-navy-950 text-white">
      <AppHeader showUser backTo="/report/learning-style/latest" backLabel={t.latestReport} />
      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
        <div className="flex items-center justify-between mb-8">
          <div><h1 className="text-2xl font-semibold mb-1">{t.title}</h1><p className="text-sm text-slate-400">{sub}</p></div>
          <Link href="/assessment/learning-style" className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-md bg-teal-500/10 text-teal-400 border border-teal-500/20 hover:bg-teal-500/20 transition-colors">{t.takeAgain}<ArrowRight className="w-3.5 h-3.5" /></Link>
        </div>
        {assessments.length === 0 ? (
          <div className="py-16 text-center text-slate-500 text-sm">{t.empty} <Link href="/assessment/learning-style" className="text-teal-400 hover:text-teal-300">{t.emptyLink}</Link></div>
        ) : (
          <div className="space-y-3">
            <h2 className="text-sm font-semibold">{t.allAssessments}</h2>
            {assessments.map((a) => (
              <div key={a.id} className="p-4 rounded-lg mq-surface">
                <div className="flex items-center justify-between mb-3">
                  <p className="text-xs text-slate-400">{new Date(a.createdAt).toLocaleString()}</p>
                  <Link href="/report/learning-style/latest" className="text-xs text-teal-400 hover:text-teal-300">{t.latestReportLink}</Link>
                </div>
                <div className="grid grid-cols-3 gap-3 text-center">
                  <div><p className="text-[10px] text-slate-500">{t.visual}</p><p className="text-sm font-mono text-teal-300">{Math.round(a.visualScore)}</p></div>
                  <div><p className="text-[10px] text-slate-500">{t.auditory}</p><p className="text-sm font-mono text-amber-300">{Math.round(a.auditoryScore)}</p></div>
                  <div><p className="text-[10px] text-slate-500">{t.kinesthetic}</p><p className="text-sm font-mono text-rose-300">{Math.round(a.kinestheticScore)}</p></div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
