"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import AppHeader from "@/components/app-header";
import { getCharacterStrengthsInsights } from "@/lib/character-strengths-report";
import { useI18n } from "@/lib/i18n";
import { ArrowRight } from "lucide-react";

interface HistoryRow { id: string; createdAt: string; [key: string]: unknown; }

const zh = {
  latestReport: "最新报告",
  error: "无法加载历史记录。",
  takeAssessment: "去做测评",
  title: "品格优势历史",
  subtitle: "{n} 次测评 - 24 项品格优势",
  takeAgain: "再测一次",
  empty: "还没有完成的测评。",
  emptyLink: "去做品格优势测评",
  allAssessments: "全部测评",
  latestReportLink: "最新报告",
};

const en: typeof zh = {
  latestReport: "Latest Report",
  error: "Unable to load history.",
  takeAssessment: "Take the assessment",
  title: "Character Strengths History",
  subtitle: "{n} assessments - 24 character strengths",
  takeAgain: "Take Again",
  empty: "No completed assessments yet.",
  emptyLink: "Take the Character Strengths assessment",
  allAssessments: "All Assessments",
  latestReportLink: "Latest Report",
};

const ja: typeof zh = {
  latestReport: "最新レポート",
  error: "履歴を読み込めませんでした。",
  takeAssessment: "テストを受ける",
  title: "品格の強み履歴",
  subtitle: "{n}回のテスト - 24の品格強み",
  takeAgain: "もう一度",
  empty: "完了したテストはまだありません。",
  emptyLink: "品格の強みテストを受ける",
  allAssessments: "すべてのテスト",
  latestReportLink: "最新レポート",
};

export default function CharacterStrengthsHistory() {
  const t = useI18n(zh, en, ja);
  const zhMode = t === zh;
  const jaMode = t === ja;
  const [data, setData] = useState<{ assessments?: HistoryRow[]; error?: boolean } | null>(null);

  useEffect(() => {
    fetch("/api/assessment/character-strengths/history").then((r) => r.json()).then((d) => setData(d)).catch(() => setData({ error: true }));
  }, []);

  if (!data) return <div className="min-h-screen bg-navy-950 flex items-center justify-center"><div className="w-5 h-5 border-2 border-amber-500 border-t-transparent rounded-full animate-spin" /></div>;
  if (data.error || !data.assessments) {
    return <div className="min-h-screen bg-navy-950 text-white"><AppHeader showUser backTo="/dashboard" backLabel="Dashboard" /><div className="flex items-center justify-center" style={{ minHeight: "calc(100vh - 56px)" }}><div className="text-center"><p className="text-slate-400 mb-4">{t.error}</p><Link href="/assessment/character-strengths" className="text-amber-400 hover:text-amber-300">{t.takeAssessment}</Link></div></div></div>;
  }

  const assessments = data.assessments;
  const sub = t.subtitle.replace("{n}", String(assessments.length));

  return (
    <div className="min-h-screen bg-navy-950 text-white">
      <AppHeader showUser backTo="/report/character-strengths/latest" backLabel={t.latestReport} />
      <main className="max-w-4xl mx-auto px-6 py-8">
        <div className="flex items-center justify-between mb-8">
          <div><h1 className="text-2xl font-semibold mb-1">{t.title}</h1><p className="text-sm text-slate-400">{sub}</p></div>
          <Link href="/assessment/character-strengths" className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-md bg-amber-500/10 text-amber-400 border border-amber-500/20 hover:bg-amber-500/20 transition-colors">{t.takeAgain}<ArrowRight className="w-3.5 h-3.5" /></Link>
        </div>

        {assessments.length === 0 ? (
          <div className="py-16 text-center text-slate-500 text-sm">{t.empty} <Link href="/assessment/character-strengths" className="text-amber-400 hover:text-amber-300">{t.emptyLink}</Link></div>
        ) : (
          <div className="space-y-3">
            <h2 className="text-sm font-semibold">{t.allAssessments}</h2>
            {assessments.map((a) => {
              const scores = a as unknown as Record<string, number>;
              const top = getCharacterStrengthsInsights(scores, 5);
              return (
                <div key={a.id} className="p-4 rounded-lg mq-surface">
                  <div className="flex items-center justify-between mb-3">
                    <p className="text-xs text-slate-400">{new Date(a.createdAt).toLocaleString()}</p>
                    <Link href="/report/character-strengths/latest" className="text-xs text-amber-400 hover:text-amber-300">{t.latestReportLink}</Link>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {top.map((v) => (
                      <span key={v.key} className="rounded-lg bg-navy-850/50 border border-navy-800/50 px-2.5 py-1.5 text-xs">
                      <span className="text-slate-300">{zhMode ? v.labelZh : jaMode ? v.labelJa : v.labelEn}</span>
                        <span className="ml-1.5 text-amber-400 mq-numeral">{v.score}%</span>
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}
