"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import AppHeader from "@/components/app-header";
import { jungianDimensions } from "@/lib/questions/jungian";
import { useI18n, useLang } from "@/lib/i18n";
import { ArrowRight } from "lucide-react";

const zh = { latest: "最新报告", title: "荣格测试历史", empty: "还没有测评记录。", take: "去做荣格测试", error: "无法加载历史记录。", score: "主导", order: "功能排序" };
const en: typeof zh = { latest: "Latest Report", title: "Jungian History", empty: "No assessment records yet.", take: "Take the Jungian test", error: "Unable to load history.", score: "Dominant", order: "Stack" };
const ja: typeof zh = { latest: "最新レポート", title: "ユングテストの履歴", empty: "評価記録はまだありません。", take: "ユングテストを受ける", error: "履歴を読み込めませんでした。", score: "主機能", order: "機能スタック" };

export default function JungianHistory() {
  const t = useI18n(zh, en, ja);
  const { lang } = useLang();
  const [data, setData] = useState<{ assessments?: Array<Record<string, unknown>>; error?: boolean } | null>(null);
  useEffect(() => {
    fetch("/api/assessment/jungian/history").then((r) => r.json()).then(setData).catch(() => setData({ error: true }));
  }, []);
  if (!data) return <div className="min-h-screen bg-navy-950 flex items-center justify-center"><div className="w-5 h-5 border-2 border-violet-500 border-t-transparent rounded-full animate-spin" /></div>;
  if (data.error || !data.assessments) return <div className="min-h-screen bg-navy-950 text-white"><AppHeader showUser backTo="/report/jungian/latest" backLabel={t.latest} /><p className="text-center text-slate-400 mt-16">{t.error}</p></div>;
  const zhMode = lang === "zh";
  const dimLabel = (key: string) => {
    const d = jungianDimensions.find((x) => x.key === key);
    return d ? (zhMode ? d.labelZh : lang === "ja" ? d.labelJa : d.label) : key;
  };
  return (
    <div className="min-h-screen bg-navy-950 text-white">
      <AppHeader showUser backTo="/report/jungian/latest" backLabel={t.latest} />
      <main className="max-w-3xl mx-auto px-6 py-8">
        <div className="flex items-center justify-between mb-6"><h1 className="text-xl font-semibold">{t.title}</h1><Link href="/assessment/jungian" className="mq-ghost-btn px-3 py-1.5 text-xs">{t.take}<ArrowRight className="w-3 h-3" /></Link></div>
        {data.assessments.length === 0 ? <p className="text-slate-500 text-sm">{t.empty}</p> : (
          <div className="space-y-3">
            {data.assessments.map((a) => {
              const r = a as Record<string, string>;
              const order = String(r.functionOrder || "").split(",").filter(Boolean);
              return (
                <div key={String(a.id)} className="mq-surface rounded-xl p-4">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-xs text-slate-400">{new Date(String(a.createdAt)).toLocaleString()}</p>
                    <Link href="/report/jungian/latest" className="text-xs text-violet-400">{t.latest}</Link>
                  </div>
                  <p className="text-sm text-slate-200">{t.score}: {dimLabel(String(r.dominant || ""))}</p>
                  <p className="text-[10px] text-slate-500 mt-1">{t.order}: {order.map(dimLabel).join(" → ")}</p>
                </div>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}
