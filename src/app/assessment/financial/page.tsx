"use client";

import Link from "next/link";
import AppHeader from "@/components/app-header";
import AssessmentInfoSection from "@/components/assessment-info-section";
import { FINANCIAL_INFO } from "@/lib/assessment-info";
import { FINANCIAL_GROUPS } from "@/lib/questions/financial";
import { useI18n, useLang } from "@/lib/i18n";
import { ArrowRight } from "lucide-react";

const zh = {
  back: "返回",
  title: "财务健康画像",
  sub: "用可对照的现实指标量化应急缓冲、现金流、保障与长期积累，并对照常见财务健康基准给出结论。",
  dims: "4 项定量维度",
  meta1: "12 项数字输入，约 3 分钟。",
  meta2: "按最近 3-6 个月的真实情况填写，分数参照常见财务健康建议而非临床评估。",
  start: "开始评估",
};

const en: typeof zh = {
  back: "Back",
  title: "Financial Health Profile",
  sub: "Quantify your buffer, cashflow, protection, and long-term progress with benchmarkable real-world inputs.",
  dims: "4 Quantitative Dimensions",
  meta1: "12 numeric inputs. Approximately 3 minutes.",
  meta2: "Answer based on your last 3-6 months. Scores follow common financial-health reference ranges, not clinical advice.",
  start: "Start Assessment",
};

const ja: typeof zh = {
  back: "戻る",
  title: "ファイナンシャルヘルスプロフィール",
  sub: "緊急余力、キャッシュフロー、保障、長期的な資産形成を現実的な指標で定量化します。",
  dims: "4つの定量指標",
  meta1: "12項目の数値入力。約3分。",
  meta2: "直近3〜6ヶ月の実際の状況で回答してください。",
  start: "評価を始める",
};

export default function FinancialIntro() {
  const t = useI18n(zh, en, ja);
  const { lang } = useLang();
  const jaMode = lang === "ja";
  const zhMode = t === zh;
  return (
    <div className="min-h-screen bg-navy-950 text-white">
      <AppHeader showUser backTo="/dashboard" backLabel={t.back} />
      <main className="max-w-3xl mx-auto px-8 py-12">
        <h1 className="text-2xl font-bold mb-3 text-center">{t.title}</h1>
        <p className="text-slate-300 mb-8 text-base text-center">{t.sub}</p>
        <div className="p-6 rounded-xl bg-navy-900 border border-navy-800 mb-8">
          <h2 className="font-semibold text-sm mb-4">{t.dims}</h2>
          <div className="grid grid-cols-2 gap-3">
            {FINANCIAL_GROUPS.map((d) => (
              <div key={d.key} className="flex items-center gap-2 text-sm">
                <span className="w-2 h-2 rounded-full bg-emerald-400 mt-1.5 shrink-0" />
                <span className="font-medium text-slate-100">{jaMode ? d.ja : zhMode ? d.zh : d.en}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="text-sm text-slate-400 mb-8 space-y-2 text-center">
          <p>{t.meta1}</p>
          <p>{t.meta2}</p>
        </div>
        <AssessmentInfoSection info={FINANCIAL_INFO} />
        <div className="flex justify-center">
          <Link href="/assessment/financial/take" className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-emerald-500 text-white text-sm font-semibold hover:bg-emerald-400 transition-colors">
            {t.start}<ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </main>
    </div>
  );
}
