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
  title: "昼夜节律历史",
  subtitle: "{n} 次测试 - 晨型倾向趋势",
  takeAgain: "重新测试",
  empty: "还没有完成的测试。",
  emptyLink: "去做昼夜节律测试",
  allAssessments: "全部测试",
  latestReportLink: "最新报告",
  score: "晨型倾向",
};

const en: typeof zh = {
  latestReport: "Latest Report",
  error: "Unable to load history.",
  takeAssessment: "Take the test",
  title: "Chronotype History",
  subtitle: "{n} assessments - Morningness trend",
  takeAgain: "Re-test",
  empty: "No completed assessments yet.",
  emptyLink: "Take the Chronotype test",
  allAssessments: "All Assessments",
  latestReportLink: "Latest Report",
  score: "Morningness",
};

const ja: typeof zh = {
  latestReport: "最新レポート",
  error: "履歴を読み込めませんでした。",
  takeAssessment: "テストを受ける",
  title: "クロノタイプの履歴",
  subtitle: "{n}回のテスト - 朝型傾向の推移",
  takeAgain: "もう一度受ける",
  empty: "完了したテストはまだありません。",
  emptyLink: "クロノタイプテストを受ける",
  allAssessments: "すべてのテスト",
  latestReportLink: "最新レポート",
  score: "朝型傾向",
};

export default function ChronotypeHistoryPage() {
  const t = useI18n(zh, en, ja);
  const [data, setData] = useState<{ assessments: Array<{ id: string; score: number; type: string; createdAt: string }>; count: number } | null>(null);

  useEffect(() => {
    fetch("/api/assessment/chronotype/history").then((r) => r.json()).then((d) => setData(d)).catch(() => setData({ assessments: [], count: 0 }));
  }, []);

  if (!data) return <div className="min-h-screen bg-navy-950 flex items-center justify-center"><div className="w-5 h-5 border-2 border-amber-500 border-t-transparent rounded-full animate-spin" /></div>;
  const assessments = data.assessments || [];
  const sub = t.subtitle.replace("{n}", String(data.count || assessments.length));

  return (
    <div className="min-h-screen bg-navy-950 text-white">
      <AppHeader showUser backTo="/report/chronotype/latest" backLabel={t.latestReport} />
      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
        <div className="flex items-center justify-between mb-8">
          <div><h1 className="text-2xl font-semibold mb-1">{t.title}</h1><p className="text-sm text-slate-400">{sub}</p></div>
          <Link href="/assessment/chronotype" className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-md bg-amber-500/10 text-amber-400 border border-amber-500/20 hover:bg-amber-500/20 transition-colors">{t.takeAgain}<ArrowRight className="w-3.5 h-3.5" /></Link>
        </div>
        {assessments.length === 0 ? (
          <div className="py-16 text-center text-slate-500 text-sm">{t.empty} <Link href="/assessment/chronotype" className="text-amber-400 hover:text-amber-300">{t.emptyLink}</Link></div>
        ) : (
          <div className="space-y-3">
            <h2 className="text-sm font-semibold">{t.allAssessments}</h2>
            {assessments.map((a) => (
              <div key={a.id} className="p-4 rounded-lg mq-surface">
                <div className="flex items-center justify-between mb-3">
                  <p className="text-xs text-slate-400">{new Date(a.createdAt).toLocaleString()}</p>
                  <Link href="/report/chronotype/latest" className="text-xs text-amber-400 hover:text-amber-300">{t.latestReportLink}</Link>
                </div>
                <div className="flex items-center gap-3">
                  <p className="text-2xl font-bold text-amber-400">{Math.round(a.score)}</p>
                  <p className="text-xs text-slate-500">{t.score}</p>
                  <div className="flex-1 h-2 bg-navy-850/50 rounded-full overflow-hidden"><div className="h-full bg-amber-500 rounded-full" style={{ width: ((a.score - 12) / 48) * 100 + "%" }} /></div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
