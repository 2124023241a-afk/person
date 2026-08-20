"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useI18n, useLang } from "@/lib/i18n";
import type { ProactiveInsight } from "@/lib/proactive-coach";
import { BookOpen, CheckCircle2, Compass, Flame, Sparkles, Target } from "lucide-react";

const zh = {
  title: "主动教练",
  desc: "根据测评、目标、课程与复盘状态，为你生成今天最值得做的一件事。",
  loading: "正在生成建议…",
  error: "暂时无法生成建议",
  retry: "重试",
};

const en: typeof zh = {
  title: "Proactive Coach",
  desc: "One prioritized suggestion built from your assessments, goals, courses, and reviews.",
  loading: "Preparing suggestions...",
  error: "Unable to prepare suggestions",
  retry: "Retry",
};

const ja: typeof zh = {
  title: "プロアクティブコーチ",
  desc: "評価・目標・コース・振り返りから、今日の最優先アクションを生成します。",
  loading: "提案を準備中…",
  error: "提案を準備できませんでした",
  retry: "再試行",
};

function InsightIcon({ type }: { type: string }) {
  if (type === "next-assessment") return <Compass className="w-4 h-4" />;
  if (type === "weekly-review") return <CheckCircle2 className="w-4 h-4" />;
  if (type === "weekly-report") return <Sparkles className="w-4 h-4" />;
  if (type === "set-goal") return <Target className="w-4 h-4" />;
  if (type === "continue-course") return <BookOpen className="w-4 h-4" />;
  return <Flame className="w-4 h-4" />;
}

export default function ProactiveCoachPanel() {
  const t = useI18n(zh, en, ja);
  const { lang } = useLang();
  const [insights, setInsights] = useState<ProactiveInsight[] | null>(null);
  const [error, setError] = useState(false);

  function load() {
    fetch("/api/growth/coach/insight")
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((d) => {
        setError(false);
        setInsights(d.insights || []);
      })
      .catch(() => {
        setError(true);
        setInsights([]);
      });
  }

  useEffect(() => {
    load();
  }, []);

  return (
    <section className="mb-8 rounded-2xl border border-indigo-500/20 bg-gradient-to-br from-indigo-500/10 via-navy-900/80 to-navy-950/80 p-5 md:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div className="flex items-center gap-2.5">
          <span className="mq-icon-tile w-8 h-8 shrink-0"><Sparkles className="w-4 h-4 text-indigo-400" /></span>
          <div>
            <h2 className="text-sm font-semibold">{t.title}</h2>
            <p className="text-xs text-slate-500">{t.desc}</p>
          </div>
        </div>
        {error && (
          <button onClick={load} className="mq-ghost-btn px-3 py-1.5 text-xs">{t.retry}</button>
        )}
      </div>

      {!insights && !error && (
        <p className="text-xs text-slate-500 animate-pulse">{t.loading}</p>
      )}
      {insights && insights.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {insights.map((item) => {
            const pick = (r: { en: string; zh: string; ja: string }) =>
              lang === "ja" ? r.ja : lang === "zh" ? r.zh : r.en;
            return (
              <Link
                key={item.key}
                href={item.href}
                className="group rounded-xl border border-white/10 bg-white/[0.03] p-4 transition-colors hover:border-indigo-500/40 hover:bg-indigo-500/5"
              >
                <div className="flex items-start gap-2.5 mb-2.5">
                  <span className="mq-icon-tile w-8 h-8 shrink-0"><InsightIcon type={item.key} /></span>
                  <span className="text-[10px] text-slate-500 mq-numeral mt-1">#{item.priority}</span>
                </div>
                <h3 className="text-xs font-semibold text-slate-100 leading-snug mb-1.5 break-words">{pick(item.title)}</h3>
                <p className="text-[11px] text-slate-500 leading-relaxed break-words">{pick(item.body)}</p>
              </Link>
            );
          })}
        </div>
      )}
      {insights && insights.length === 0 && !error && (
        <p className="text-xs text-slate-500">{t.loading}</p>
      )}
    </section>
  );
}
