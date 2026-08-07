"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import AppHeader from "@/components/app-header";
import { useI18n, useLang } from "@/lib/i18n";
import type { PlanPhase } from "@/lib/plan";
import { ArrowRight, Briefcase, CheckCircle2, Circle, Lock, Printer, Sparkles, Target } from "lucide-react";

interface PlanData {
  phases: PlanPhase[];
  done: Record<string, boolean>;
  isPro: boolean;
  streak: number;
  completion: number;
}

const zh = {
  back: "返回",
  title: "90 天个人发展计划",
  desc: "把测评、课程、目标与复盘合成一张可执行的路线图。",
  proLocked: "Pro 解锁完整计划",
  proLockedDesc: "免费版可查看第一阶段；升级 Pro 解锁刻意练习与成果作品集阶段。",
  upgrade: "升级 Pro",
  doneCount: "已完成 {n} 项",
  streak: "连续 {n} 天",
  phase: "阶段 {n}/3",
  print: "打印计划",
  actionsDone: "完成",
  actionsTodo: "待办",
  openAction: "打开",
};

const en: typeof zh = {
  back: "Back",
  title: "90-Day Personal Development Plan",
  desc: "One actionable roadmap built from your assessments, courses, goals, and reviews.",
  proLocked: "Pro unlocks the full plan",
  proLockedDesc: "Free users see Phase 1. Upgrade to unlock deliberate practice and portfolio stages.",
  upgrade: "Upgrade to Pro",
  doneCount: "{n} actions done",
  streak: "{n} day streak",
  phase: "Phase {n}/3",
  print: "Print Plan",
  actionsDone: "Done",
  actionsTodo: "To do",
  openAction: "Open",
};

const ja: typeof zh = {
  back: "戻る",
  title: "90日間パーソナル開発プラン",
  desc: "テスト、コース、目標、レビューを1つの実行可能なロードマップにまとめます。",
  proLocked: "Proで完全版プランを解除",
  proLockedDesc: "無料版はフェーズ1まで表示できます。Proで実践と成果物の段階を解除します。",
  upgrade: "Proにアップグレード",
  doneCount: "{n}件完了",
  streak: "連続{n}日",
  phase: "フェーズ {n}/3",
  print: "プランを印刷",
  actionsDone: "完了",
  actionsTodo: "未完了",
  openAction: "開く",
};

export default function PlanPage() {
  const t = useI18n(zh, en, ja);
  const { lang } = useLang();
  const zhMode = lang === "zh";
  const [data, setData] = useState<PlanData | null>(null);
  const [busy, setBusy] = useState<string | null>(null);

  function load() {
    fetch("/api/plan")
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (!d) return;
        setData({
          phases: d.plan?.phases || [],
          done: d.done || {},
          isPro: Boolean(d.isPro),
          streak: d.streak || 0,
          completion: d.completion || 0,
        });
      });
  }

  useEffect(() => {
    load();
  }, []);

  async function toggle(phaseId: string, actionId: string, done: boolean) {
    const key = `${phaseId}:${actionId}`;
    setBusy(key);
    try {
      const res = await fetch("/api/plan", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phase: phaseId, actionId, done }),
      });
      if (res.ok) {
        const next = await res.json();
        setData((prev) => prev ? { ...prev, done: next.done || {}, phases: next.plan?.phases || prev.phases } : prev);
      }
    } finally {
      setBusy(null);
    }
  }

  if (!data) {
    return (
      <div className="min-h-screen bg-navy-950 text-white">
        <AppHeader showUser backTo="/dashboard" backLabel={t.back} />
        <main className="max-w-5xl mx-auto px-6 py-8"><div className="animate-pulse space-y-4"><div className="h-10 w-64 mq-skeleton rounded-lg" /><div className="h-40 mq-skeleton rounded-2xl" /><div className="h-64 mq-skeleton rounded-2xl" /></div></main>
      </div>
    );
  }

  const doneCount = Object.values(data.done).filter(Boolean).length;
  const visiblePhases = data.isPro ? data.phases : data.phases.slice(0, 1);
  const phaseIcons = [<Sparkles key="p1" className="w-4 h-4" />, <Target key="p2" className="w-4 h-4" />, <Briefcase key="p3" className="w-4 h-4" />];
  const totalActions = data.phases.reduce((sum, phase) => sum + phase.actions.length, 0);
  const overallPct = totalActions ? Math.round((doneCount / totalActions) * 100) : 0;

  return (
    <div className="min-h-screen bg-navy-950 text-white">
      <AppHeader showUser backTo="/dashboard" backLabel={t.back} />
      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-10 animate-fade-in">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-indigo-500/15 text-indigo-400 flex items-center justify-center"><Sparkles className="w-4 h-4" /></div>
            <div>
              <h1 className="text-2xl font-semibold tracking-tight">{t.title}</h1>
              <p className="text-sm text-slate-400">{t.desc}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-[10px] text-slate-400">{t.doneCount.replace("{n}", String(doneCount))}</span>
            <span className="text-[10px] text-emerald-400">{t.streak.replace("{n}", String(data.streak))}</span>
            <button onClick={() => window.print()} className="no-print mq-ghost-btn px-3 py-1.5"><Printer className="w-3.5 h-3.5" />{t.print}</button>
          </div>
        </div>

        <section className="relative mb-8 overflow-hidden rounded-2xl mq-surface p-6">
          <div className="pointer-events-none absolute inset-0 mq-hero-wash" />
          <div className="relative flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-[10px] text-slate-500 mb-1">{t.title}</p>
              <p className="text-sm text-slate-300">{t.doneCount.replace("{n}", String(doneCount))} / {totalActions}</p>
            </div>
            <div className="w-full sm:w-64">
              <div className="mq-progress-lg"><span style={{ width: overallPct + "%" }} /></div>
              <p className="text-[10px] text-slate-500 mt-2 text-right">{overallPct}%</p>
            </div>
          </div>
        </section>

        {!data.isPro && (
          <section className="mb-8 rounded-xl border border-pink-500/25 bg-pink-500/10 p-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-sm font-semibold text-pink-400"><Lock className="w-4 h-4" />{t.proLocked}</div>
              <p className="text-xs text-slate-400 flex-1 min-w-[220px]">{t.proLockedDesc}</p>
              <Link href="/pricing" className="mq-pink-btn px-4 py-2">{t.upgrade}<ArrowRight className="w-3.5 h-3.5" /></Link>
            </div>
          </section>
        )}

        <div className="space-y-6">
          {visiblePhases.map((phase, pi) => {
            const phaseDone = phase.actions.filter((a) => data.done[`${phase.id}:${a.id}`]).length;
            return (
              <section key={phase.id} className="mq-surface mq-card-accent rounded-2xl p-6 md:p-7">
                <div className="flex flex-wrap items-start gap-3 mb-3">
                  <span className="mq-phase-num shrink-0">{String(pi + 1).padStart(2, "0")}</span>
                  <div>
                    <p className="text-[10px] text-slate-500 mb-1">{t.phase.replace("{n}", String(pi + 1))} · {zhMode ? phase.daysZh : phase.daysEn}</p>
                    <h2 className="text-lg font-semibold">{zhMode ? phase.titleZh : phase.titleEn}</h2>
                    <p className="text-xs text-slate-400 mt-1 leading-relaxed">{zhMode ? phase.focusZh : phase.focusEn}</p>
                  </div>
                  <div className="ml-auto flex items-center gap-3">
                    <span className={"w-8 h-8 rounded-lg flex items-center justify-center " + (pi === 0 ? "bg-indigo-500/15 text-indigo-400" : pi === 1 ? "bg-emerald-500/15 text-emerald-400" : "bg-amber-500/15 text-amber-400")}>{phaseIcons[pi]}</span>
                    <span className="text-[10px] text-slate-500">{phaseDone}/{phase.actions.length}</span>
                  </div>
                </div>
                <div className="mq-progress-sm mb-5">
                  <span style={{ width: (phaseDone / phase.actions.length) * 100 + "%" }} />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {phase.actions.map((action) => {
                    const done = Boolean(data.done[`${phase.id}:${action.id}`]);
                    const key = `${phase.id}:${action.id}`;
                    return (
                      <div
                        key={action.id}
                        className={"flex items-start gap-3 rounded-xl border p-4 transition-colors " + (done ? "border-emerald-500/25 bg-emerald-500/5" : "border-white/10 bg-white/[0.03] hover:border-indigo-500/40")}
                      >
                        <button
                          onClick={() => toggle(phase.id, action.id, !done)}
                          disabled={busy === key}
                          className="shrink-0 mt-0.5"
                          aria-label={done ? t.actionsDone : t.actionsTodo}
                        >
                          {done ? <CheckCircle2 className="w-4 h-4 text-emerald-400" /> : <Circle className="w-4 h-4 text-slate-600" />}
                        </button>
                        <span className="min-w-0 flex-1">
                          <span className={"block text-xs font-medium leading-snug break-words " + (done ? "text-emerald-400" : "text-slate-200")}>{zhMode ? action.titleZh : action.titleEn}</span>
                          <span className="block text-[10px] text-slate-500 mt-1 leading-relaxed">{zhMode ? action.detailZh : action.detailEn}</span>
                        </span>
                        {action.href && (
                          <Link href={action.href} className="shrink-0 inline-flex items-center gap-1 text-[10px] text-indigo-400 hover:text-indigo-300 mt-0.5">
                            {t.openAction}<ArrowRight className="w-3 h-3" />
                          </Link>
                        )}
                      </div>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>
      </main>
    </div>
  );
}
