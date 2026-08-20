"use client";

import { useEffect, useState } from "react";
import { useI18n, useLang } from "@/lib/i18n";
import type { CoachWeeklyReportRecord } from "@/lib/db";
import {
  BookOpen,
  CalendarRange,
  CheckCircle2,
  Flame,
  GraduationCap,
  History,
  ListChecks,
  RefreshCw,
  Sparkles,
  Target,
  TrendingUp,
} from "lucide-react";

interface WeeklyData {
  weekStart: string;
  current: CoachWeeklyReportRecord;
  history: CoachWeeklyReportRecord[];
}

const zh = {
  title: "教练周报",
  desc: "每周自动汇总你的目标、课程、计划进度与下一步，成为教练持续记住你的成长档案。",
  refresh: "刷新",
  loading: "正在生成周报...",
  error: "暂时无法生成周报",
  retry: "重试",
  weekOf: "本周",
  summary: "本周小结",
  focus: "本周焦点",
  momentum: "节奏",
  blockers: "卡点",
  nextFocus: "下一步",
  statsActiveDays: "活跃天数",
  statsGoals: "目标完成",
  statsLessons: "学习小节",
  statsCourses: "课程完成",
  statsPlan: "计划进度",
  statsProfile: "测评档案",
  statsStreak: "连续记录",
  historyTitle: "历史周报",
  historyEmpty: "新周报会在这里按周累积，成为你的成长记忆。",
  updated: "更新于",
};

const en: typeof zh = {
  title: "Coach Weekly Report",
  desc: "A weekly snapshot of your goals, courses, plan progress, and next focus that the coach keeps in memory.",
  refresh: "Refresh",
  loading: "Preparing weekly report...",
  error: "Unable to prepare the weekly report",
  retry: "Retry",
  weekOf: "This week",
  summary: "Summary",
  focus: "Focus",
  momentum: "Momentum",
  blockers: "Blockers",
  nextFocus: "Next step",
  statsActiveDays: "Active days",
  statsGoals: "Goals done",
  statsLessons: "Lessons",
  statsCourses: "Courses",
  statsPlan: "Plan progress",
  statsProfile: "Profile",
  statsStreak: "Streak",
  historyTitle: "Past Reports",
  historyEmpty: "New reports will collect here week by week as your growth memory.",
  updated: "Updated",
};

const ja: typeof zh = {
  title: "コーチ週次レポート",
  desc: "目標・コース・プラン進捗・次の一歩を毎週自動でまとめ、コーチが記憶として保持します。",
  refresh: "更新",
  loading: "週次レポートを作成中...",
  error: "週次レポートを作成できません",
  retry: "再試行",
  weekOf: "今週",
  summary: "サマリー",
  focus: "今週のフォーカス",
  momentum: "リズム",
  blockers: "ブロッカー",
  nextFocus: "次の一歩",
  statsActiveDays: "アクティブ日数",
  statsGoals: "目標完了",
  statsLessons: "レッスン",
  statsCourses: "コース完了",
  statsPlan: "プラン進捗",
  statsProfile: "プロフィール",
  statsStreak: "連続記録",
  historyTitle: "過去のレポート",
  historyEmpty: "新しいレポートが毎週ここに蓄積され、成長の記憶になります。",
  updated: "更新",
};

function weekLabel(start: string, lang: string): string {
  const from = new Date(`${start}T00:00:00Z`);
  const to = new Date(from.getTime() + 6 * 86400000);
  const locale = lang === "zh" ? "zh-CN" : lang === "ja" ? "ja-JP" : "en-US";
  const options: Intl.DateTimeFormatOptions = { month: "short", day: "numeric", timeZone: "UTC" };
  return `${from.toLocaleDateString(locale, options)} - ${to.toLocaleDateString(locale, options)}`;
}

function Localized({ value, lang }: { value: { en: string; zh: string; ja: string }; lang: string }) {
  const picked = lang === "ja" ? value.ja : lang === "zh" ? value.zh : value.en;
  return <>{picked}</>;
}

export default function CoachWeeklyPanel() {
  const t = useI18n(zh, en, ja);
  const { lang } = useLang();
  const [data, setData] = useState<WeeklyData | null>(null);
  const [error, setError] = useState(false);
  const [busy, setBusy] = useState(false);

  function load() {
    fetch("/api/growth/coach/weekly")
      .then((res) => (res.ok ? res.json() : Promise.reject()))
      .then((d) => {
        setData(d);
        setError(false);
        setBusy(false);
      })
      .catch(() => {
        setError(true);
        setBusy(false);
      });
  }

  function refresh() {
    setBusy(true);
    load();
  }

  useEffect(() => {
    load();
  }, []);

  const current = data?.current;
  const stats = current
    ? [
        { label: t.statsActiveDays, value: String(current.stats.activeDays), icon: <Flame className="w-3.5 h-3.5" /> },
        { label: t.statsGoals, value: String(current.stats.goalsDone), icon: <Target className="w-3.5 h-3.5" /> },
        { label: t.statsLessons, value: String(current.stats.lessonsDone), icon: <BookOpen className="w-3.5 h-3.5" /> },
        { label: t.statsCourses, value: String(current.stats.coursesDone), icon: <GraduationCap className="w-3.5 h-3.5" /> },
        { label: t.statsPlan, value: `${current.stats.planDone}/${current.stats.planTotal}`, icon: <ListChecks className="w-3.5 h-3.5" /> },
        { label: t.statsProfile, value: `${current.stats.completion}/6`, icon: <CheckCircle2 className="w-3.5 h-3.5" /> },
        { label: t.statsStreak, value: `${current.stats.streak}`, icon: <TrendingUp className="w-3.5 h-3.5" /> },
      ]
    : [];

  return (
    <section className="mq-surface rounded-xl p-6 mb-8">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-1">
        <div className="flex items-center gap-2.5">
          <span className="mq-icon-tile w-8 h-8 shrink-0"><Sparkles className="w-4 h-4 text-amber-400" /></span>
          <div>
            <h2 className="text-sm font-semibold">{t.title}</h2>
            <p className="text-xs text-slate-500">{t.desc}</p>
          </div>
        </div>
        <button
          onClick={refresh}
          disabled={busy}
          className="inline-flex items-center gap-1.5 text-[10px] px-2.5 py-1.5 rounded-md bg-slate-500/10 text-slate-400 border border-slate-500/20 hover:bg-slate-500/20 disabled:opacity-40 transition-colors"
        >
          <RefreshCw className={"w-3 h-3 " + (busy ? "animate-spin" : "")} />
          {t.refresh}
        </button>
      </div>

      {!current && !error && <p className="text-xs text-slate-500 mt-4 animate-pulse">{t.loading}</p>}
      {error && (
        <div className="mt-4 flex items-center justify-between gap-3">
          <p className="text-xs text-red-400">{t.error}</p>
          <button onClick={refresh} className="mq-ghost-btn px-3 py-1.5 text-xs">{t.retry}</button>
        </div>
      )}

      {current && (
        <>
          <div className="flex flex-wrap items-center gap-2 text-[10px] text-slate-500 mt-3 mb-4">
            <span className="inline-flex items-center gap-1"><CalendarRange className="w-3 h-3 text-amber-400" />{t.weekOf} 路 {weekLabel(current.weekStart, lang)}</span>
            <span className="inline-flex items-center gap-1"><History className="w-3 h-3 text-slate-500" />{t.updated} {new Date(current.updatedAt).toLocaleDateString(lang === "zh" ? "zh-CN" : lang === "ja" ? "ja-JP" : "en-US")}</span>
          </div>

          <div className="rounded-xl border border-amber-500/20 bg-amber-500/5 p-4 mb-4">
            <p className="text-[10px] uppercase tracking-wide text-amber-400 mb-1.5">{t.summary}</p>
            <p className="text-sm text-slate-200 leading-relaxed"><Localized value={current.content.summary} lang={lang} /></p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2 mb-5">
            {stats.map((item) => (
              <div key={item.label} className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2.5 min-w-0">
                <p className="flex items-center gap-1.5 text-[10px] text-slate-500 mb-1.5 break-words">{item.icon}{item.label}</p>
                <p className="text-base font-semibold text-slate-100 mq-numeral">{item.value}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div className="rounded-xl border border-indigo-500/20 bg-indigo-500/5 p-4">
              <p className="flex items-center gap-1.5 text-[10px] text-indigo-400 mb-2"><Target className="w-3 h-3" />{t.focus}</p>
              <p className="text-xs text-slate-300 leading-relaxed break-words"><Localized value={current.content.focus} lang={lang} /></p>
            </div>
            <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-4">
              <p className="flex items-center gap-1.5 text-[10px] text-emerald-400 mb-2"><TrendingUp className="w-3 h-3" />{t.momentum}</p>
              <p className="text-xs text-slate-300 leading-relaxed break-words"><Localized value={current.content.momentum} lang={lang} /></p>
            </div>
            <div className="rounded-xl border border-rose-500/20 bg-rose-500/5 p-4">
              <p className="flex items-center gap-1.5 text-[10px] text-rose-400 mb-2"><Flame className="w-3 h-3" />{t.blockers}</p>
              <p className="text-xs text-slate-300 leading-relaxed break-words"><Localized value={current.content.blockers} lang={lang} /></p>
            </div>
            <div className="rounded-xl border border-cyan-500/20 bg-cyan-500/5 p-4">
              <p className="flex items-center gap-1.5 text-[10px] text-cyan-400 mb-2"><CheckCircle2 className="w-3 h-3" />{t.nextFocus}</p>
              <p className="text-xs text-slate-300 leading-relaxed break-words"><Localized value={current.content.nextFocus} lang={lang} /></p>
            </div>
          </div>

          {(data?.history?.length || 0) > 1 && (
            <details className="mt-5">
              <summary className="cursor-pointer text-xs text-slate-400 hover:text-slate-200 transition-colors">{t.historyTitle} ({data?.history.length})</summary>
              <div className="mt-3 space-y-2">
                {(data?.history?.slice(1) || []).map((report) => (
                  <div key={report.id} className="rounded-lg border border-white/10 bg-white/[0.02] p-3">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                      <p className="text-[10px] text-amber-400">{weekLabel(report.weekStart, lang)}</p>
                      <p className="text-[10px] text-slate-500">{report.stats.activeDays} {t.statsActiveDays} 路 {report.stats.goalsDone} {t.statsGoals} 路 {report.stats.lessonsDone} {t.statsLessons}</p>
                    </div>
                    <p className="text-xs text-slate-400 leading-relaxed break-words"><Localized value={report.content.summary} lang={lang} /></p>
                  </div>
                ))}
              </div>
            </details>
          )}
        </>
      )}
    </section>
  );
}
