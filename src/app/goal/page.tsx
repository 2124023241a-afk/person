"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import AppHeader from "@/components/app-header";
import { useI18n, useLang } from "@/lib/i18n";
import { CAREER_ROLES } from "@/lib/job-fit";
import { JOB_ROLE_JA } from "@/lib/job-fit-ja";
import { ArrowRight, CheckCircle2, Target } from "lucide-react";

const zh = {
  back: "返回",
  title: "选择你的目标",
  subtitle: "选一个职业目标，MindQuest 会把测评、作品集和成长计划串成通往这个目标的旅程。",
  selected: "已选择",
  choose: "选择",
  saving: "保存中...",
  saved: "目标已更新，正在进入仪表盘",
};

const en: typeof zh = {
  back: "Back",
  title: "Choose Your Goal",
  subtitle: "Pick a career goal and MindQuest will connect assessments, portfolio, and growth plans into a journey toward it.",
  selected: "Selected",
  choose: "Choose",
  saving: "Saving...",
  saved: "Goal updated. Opening your dashboard.",
};

const ja: typeof zh = {
  back: "戻る",
  title: "目標を選択",
  subtitle: "キャリア目標を選ぶと、MindQuestが評価・ポートフォリオ・成長計画をつなぎ、目標への道のりを作ります。",
  selected: "選択済み",
  choose: "選択",
  saving: "保存中...",
  saved: "目標を更新しました。ダッシュボードを開きます。",
};

export default function GoalPage() {
  const t = useI18n(zh, en, ja);
  const { lang } = useLang();
  const router = useRouter();
  const [current, setCurrent] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    fetch("/api/user/goal").then((r) => r.json()).then((d) => setCurrent(d.goalRoleKey || null)).catch(() => {});
  }, []);

  async function choose(roleKey: string) {
    if (busy) return;
    setBusy(true);
    const res = await fetch("/api/user/goal", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ goalRoleKey: roleKey }),
    });
    setBusy(false);
    if (res.ok) {
      setCurrent(roleKey);
      router.push("/dashboard");
    }
  }

  const zhMode = lang === "zh";
  return (
    <div className="min-h-screen bg-navy-950 text-white">
      <AppHeader showUser backTo="/dashboard" backLabel={t.back} />
      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8 animate-fade-in">
        <div className="mq-page-head">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Target className="w-5 h-5 text-indigo-400" />
              <h1 className="text-2xl font-semibold">{t.title}</h1>
            </div>
            <p>{t.subtitle}</p>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {CAREER_ROLES.map((role) => {
            const ja = JOB_ROLE_JA[role.key];
            const name = zhMode ? role.nameZh : lang === "ja" ? (ja?.nameJa || role.nameEn) : role.nameEn;
            const tagline = zhMode ? role.taglineZh : lang === "ja" ? (ja?.taglineJa || role.taglineEn) : role.taglineEn;
            const active = current === role.key;
            return (
              <button
                key={role.key}
                onClick={() => choose(role.key)}
                disabled={busy}
                className={"mq-surface mq-surface-hover mq-hover-glow rounded-xl p-5 text-left transition-colors " + (active ? "border-indigo-500/40" : "")}
              >
                <div className="flex items-start justify-between gap-3 mb-3">
                  <p className="text-sm font-semibold text-slate-100 break-words">{name}</p>
                  {active ? (
                    <span className="mq-card-status" data-done="true"><CheckCircle2 className="w-3 h-3" />{t.selected}</span>
                  ) : (
                    <span className="mq-card-status" data-done="false">{t.choose}<ArrowRight className="w-3 h-3" /></span>
                  )}
                </div>
                <p className="text-[11px] text-slate-500 leading-relaxed">{tagline}</p>
              </button>
            );
          })}
        </div>
        <div className="mt-8 text-center">
          <Link href="/dashboard" className="text-xs text-slate-500 hover:text-slate-300 transition-colors">{t.back}</Link>
        </div>
      </main>
    </div>
  );
}
