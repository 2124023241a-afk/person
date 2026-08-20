"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useI18n, useLang } from "@/lib/i18n";
import type { CoachCheckin } from "@/lib/coach-checkin";
import { ArrowRight, BookOpen, CheckCircle2, Flame, Sparkles, Target } from "lucide-react";

const zh = {
  title: "教练回访",
  loading: "正在读取下一步...",
  error: "暂时无法读取教练建议",
};

const en: typeof zh = {
  title: "Coach Check-in",
  loading: "Preparing your next step...",
  error: "Unable to prepare a coach suggestion",
};

const ja: typeof zh = {
  title: "コーチチェックイン",
  loading: "次の一歩を準備中...",
  error: "コーチの提案を準備できません",
};

function iconFor(key: string) {
  if (key === "next-assessment") return <Target className="w-4 h-4" />;
  if (key === "weekly-review") return <CheckCircle2 className="w-4 h-4" />;
  if (key === "continue-course") return <BookOpen className="w-4 h-4" />;
  if (key === "weekly-report") return <Sparkles className="w-4 h-4" />;
  return <Flame className="w-4 h-4" />;
}

export default function CoachCheckinCard() {
  const t = useI18n(zh, en, ja);
  const { lang } = useLang();
  const [checkin, setCheckin] = useState<CoachCheckin | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/growth/coach/checkin")
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => setCheckin(d?.checkin || null))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4 text-xs text-slate-500 animate-pulse">{t.loading}</div>;
  if (!checkin) return <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4 text-xs text-slate-500">{t.error}</div>;
  const title = lang === "ja" ? checkin.title.ja : lang === "zh" ? checkin.title.zh : checkin.title.en;
  const body = lang === "ja" ? checkin.body.ja : lang === "zh" ? checkin.body.zh : checkin.body.en;

  return (
    <Link href={checkin.href} className="group block rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-4 transition-colors hover:border-emerald-500/40 hover:bg-emerald-500/10">
      <div className="flex items-center gap-2 mb-2">
        <span className="mq-icon-tile w-7 h-7 shrink-0 text-emerald-400">{iconFor(checkin.key)}</span>
        <p className="text-[10px] uppercase tracking-wide text-emerald-400">{t.title}</p>
      </div>
      <p className="text-xs font-semibold text-slate-200 leading-snug mb-1 break-words">{title}</p>
      <p className="text-[11px] text-slate-400 leading-relaxed break-words">{body}</p>
      <span className="inline-flex items-center gap-1 text-[10px] text-emerald-400 mt-2 opacity-70 group-hover:opacity-100 transition-opacity">Open<ArrowRight className="w-3 h-3" /></span>
    </Link>
  );
}
