"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import AppHeader from "@/components/app-header";
import { useI18n } from "@/lib/i18n";
import { ArrowLeft } from "lucide-react";

interface HistoryItem {
  id: string;
  overallScore: number;
  assumptions: number;
  deductions: number;
  inferences: number;
  arguments: number;
  createdAt: string;
}

const zh = {
  back: "返回",
  title: "批判性思维历史",
  empty: "还没有测评记录。",
  take: "去做测评",
  overall: "总体",
  subAssumptions: "识别假设",
  subDeductions: "逻辑演绎",
  subInferences: "推断判断",
  subArguments: "论证评估",
};

const en: typeof zh = {
  back: "Back",
  title: "Critical Thinking History",
  empty: "No assessments yet.",
  take: "Take the assessment",
  overall: "Overall",
  subAssumptions: "Assumptions",
  subDeductions: "Deductions",
  subInferences: "Inferences",
  subArguments: "Arguments",
};

const ja: typeof zh = {
  back: "戻る",
  title: "批判的思考の履歴",
  empty: "まだ評価記録がありません。",
  take: "評価を受ける",
  overall: "総合",
  subAssumptions: "前提の認識",
  subDeductions: "演繹",
  subInferences: "推論",
  subArguments: "論証評価",
};

export default function CriticalThinkingHistory() {
  const t = useI18n(zh, en, ja);
  const [items, setItems] = useState<HistoryItem[]>([]);

  useEffect(() => {
    fetch("/api/assessment/critical-thinking/history").then((r) => r.json()).then((d) => setItems(d.items || []));
  }, []);

  return (
    <div className="min-h-screen bg-navy-950 text-white">
      <AppHeader showUser backTo="/report/critical-thinking/latest" backLabel={t.back} />
      <main className="max-w-3xl mx-auto px-6 py-8">
        <h1 className="text-2xl font-semibold mb-8">{t.title}</h1>
        {items.length === 0 ? (
          <div className="rounded-xl border border-dashed border-navy-700/60 bg-navy-900/40 p-8 text-center">
            <p className="text-xs text-slate-500 mb-4">{t.empty}</p>
            <Link href="/assessment/critical-thinking" className="mq-primary-btn px-4 py-2">{t.take}<ArrowLeft className="w-3.5 h-3.5" /></Link>
          </div>
        ) : (
          <div className="space-y-3">
            {items.map((item) => (
              <article key={item.id} className="mq-surface rounded-xl p-5">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                  <p className="text-xs text-slate-400">{new Date(item.createdAt).toLocaleString()}</p>
                  <p className="text-lg font-bold text-indigo-400">{item.overallScore}<span className="text-xs text-slate-500">/100</span></p>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-[10px] text-slate-500">
                  <span>{t.subAssumptions} {item.assumptions}%</span>
                  <span>{t.subDeductions} {item.deductions}%</span>
                  <span>{t.subInferences} {item.inferences}%</span>
                  <span>{t.subArguments} {item.arguments}%</span>
                </div>
              </article>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
