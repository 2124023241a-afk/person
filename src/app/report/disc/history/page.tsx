"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import AppHeader from "@/components/app-header";
import { useI18n } from "@/lib/i18n";
import { ArrowLeft } from "lucide-react";

interface HistoryItem {
  id: string;
  dominant: "D" | "I" | "S" | "C";
  d: number;
  i: number;
  s: number;
  c: number;
  balance: number;
  createdAt: string;
}

const zh = {
  back: "返回",
  title: "工作风格历史",
  empty: "还没有测评记录。",
  take: "去做测评",
};

const en: typeof zh = {
  back: "Back",
  title: "Workplace Style History",
  empty: "No assessments yet.",
  take: "Take the assessment",
};

const ja: typeof zh = {
  back: "戻る",
  title: "行動スタイルの履歴",
  empty: "まだ評価記録がありません。",
  take: "評価を受ける",
};

export default function DiscHistory() {
  const t = useI18n(zh, en, ja);
  const [items, setItems] = useState<HistoryItem[]>([]);

  useEffect(() => {
    fetch("/api/assessment/disc/history").then((r) => r.json()).then((d) => setItems(d.items || []));
  }, []);

  return (
    <div className="min-h-screen bg-navy-950 text-white">
      <AppHeader showUser backTo="/report/disc/latest" backLabel={t.back} />
      <main className="max-w-3xl mx-auto px-6 py-8">
        <h1 className="text-2xl font-semibold mb-8">{t.title}</h1>
        {items.length === 0 ? (
          <div className="rounded-xl border border-dashed border-navy-700/60 bg-navy-900/40 p-8 text-center">
            <p className="text-xs text-slate-500 mb-4">{t.empty}</p>
            <Link href="/assessment/disc" className="mq-primary-btn px-4 py-2">{t.take}<ArrowLeft className="w-3.5 h-3.5" /></Link>
          </div>
        ) : (
          <div className="space-y-3">
            {items.map((item) => (
              <article key={item.id} className="mq-surface rounded-xl p-5">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                  <p className="text-xs text-slate-400">{new Date(item.createdAt).toLocaleString()}</p>
                  <p className="text-lg font-bold text-rose-400">{item.dominant}</p>
                </div>
                <div className="grid grid-cols-4 gap-3 text-[10px] text-slate-500">
                  <span>D {item.d}%</span>
                  <span>I {item.i}%</span>
                  <span>S {item.s}%</span>
                  <span>C {item.c}%</span>
                </div>
              </article>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
