"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import AppHeader from "@/components/app-header";
import { valueDimensions } from "@/lib/questions/values";
import { getValuesInsights } from "@/lib/values-report";
import { useI18n, useLang } from "@/lib/i18n";
import { VALUE_JA } from "@/lib/report-ja";
import { HistoryData, ValuesAssessment } from "@/lib/api-types";
import { ArrowRight } from "lucide-react";

const zh = {
  latestReport: "最新报告",
  error: "无法加载历史记录。",
  takeAssessment: "去做测评",
  title: "价值观历史",
  subtitle: "{n} 次测评 - 10 类价值取向",
  takeAgain: "再测一次",
  empty: "还没有完成的测评。",
  emptyLink: "去做价值观测评",
  allAssessments: "全部测评",
  latestReportLink: "最新报告",
};

const en: typeof zh = {
  latestReport: "Latest Report",
  error: "Unable to load history.",
  takeAssessment: "Take the assessment",
  title: "Values History",
  subtitle: "{n} assessment{s} - 10 value types",
  takeAgain: "Take Again",
  empty: "No completed assessments yet.",
  emptyLink: "Take the Values assessment",
  allAssessments: "All Assessments",
  latestReportLink: "Latest Report",
};

const ja: typeof zh = {
  latestReport: "最新レポート",
  error: "履歴を読み込めませんでした。",
  takeAssessment: "評価を受ける",
  title: "価値観の履歴",
  subtitle: "{n}回の評価 - 10種類の価値観",
  takeAgain: "もう一度受ける",
  empty: "完了した評価はまだありません。",
  emptyLink: "価値観評価を受ける",
  allAssessments: "すべての評価",
  latestReportLink: "最新レポート",
};

export default function ValuesHistoryPage() {
  const t = useI18n(zh, en, ja);
  const zhMode = t === zh;
  const { lang } = useLang();
  const jaMode = lang === "ja";
  const [data, setData] = useState<HistoryData<ValuesAssessment> | null>(null);

  useEffect(() => {
    fetch("/api/assessment/values/history").then((r) => r.json()).then((d) => setData(d)).catch(() => setData({ error: true } as unknown as HistoryData<ValuesAssessment>));
  }, []);

  if (!data) return <div className="min-h-screen bg-navy-950 flex items-center justify-center"><div className="w-5 h-5 border-2 border-pink-500 border-t-transparent rounded-full animate-spin" /></div>;

  if ((data as unknown as { error?: boolean }).error || !data.assessments) {
    return <div className="min-h-screen bg-navy-950 text-white"><AppHeader showUser backTo="/dashboard" backLabel="Dashboard" /><div className="flex items-center justify-center" style={{ minHeight: "calc(100vh - 56px)" }}><div className="text-center"><p className="text-slate-400 mb-4">{t.error}</p><Link href="/assessment/values" className="text-pink-400 hover:text-pink-300">{t.takeAssessment}</Link></div></div></div>;
  }

  const assessments = data.assessments || [];
  const sub = t.subtitle.replace("{n}", String(assessments.length)).replace("{s}", assessments.length === 1 ? "" : "s");

  return (
    <div className="min-h-screen bg-navy-950 text-white">
      <AppHeader showUser backTo="/report/values/latest" backLabel={t.latestReport} />
      <main className="max-w-4xl mx-auto px-6 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-semibold mb-1">{t.title}</h1>
            <p className="text-sm text-slate-400">{sub}</p>
          </div>
          <Link href="/assessment/values" className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-md bg-pink-500/10 text-pink-400 border border-pink-500/20 hover:bg-pink-500/20 transition-colors">{t.takeAgain}<ArrowRight className="w-3.5 h-3.5" /></Link>
        </div>

        {assessments.length === 0 ? (
          <div className="py-16 text-center text-slate-500 text-sm">{t.empty} <Link href="/assessment/values" className="text-pink-400 hover:text-pink-300">{t.emptyLink}</Link></div>
        ) : (
          <div className="space-y-3">
            <h2 className="text-sm font-semibold">{t.allAssessments}</h2>
            {assessments.map((a) => {
              const scores = a as unknown as Record<string, number>;
              const top = getValuesInsights(scores, 3);
              return (
                <div key={a.id} className="p-4 rounded-lg mq-surface">
                  <div className="flex items-center justify-between mb-3">
                    <p className="text-xs text-slate-400">{new Date(a.createdAt).toLocaleString()}</p>
                    <Link href="/report/values/latest" className="text-xs text-pink-400 hover:text-pink-300">{t.latestReportLink}</Link>
                  </div>
                  <div className="grid grid-cols-5 gap-2">
                    {valueDimensions.map((d) => {
                      const pct = Math.round((scores[d.key] || 3) * 20);
                      return (
                        <div key={d.key} className="rounded-lg bg-navy-850/50 border border-navy-800/50 p-2 text-center">
                          <p className="text-[10px] text-slate-500 truncate">{jaMode ? d.labelJa : zhMode ? d.labelZh : d.label}</p>
                          <p className="text-sm font-mono text-pink-400">{pct}%</p>
                        </div>
                      );
                    })}
                  </div>
                  <p className="text-[10px] text-slate-500 mt-3">{top.map((v) => jaMode ? (VALUE_JA[v.key]?.title || v.titleEn) : zhMode ? v.titleZh : v.titleEn).join(" · ")}</p>
                </div>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}
