"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import AppHeader from "@/components/app-header";
import { useI18n } from "@/lib/i18n";
import type { AnalyticsSummary } from "@/lib/analytics";
import { Activity, ArrowLeft, BarChart3, CreditCard, Sparkles, Users } from "lucide-react";

const zh = {
  back: "返回",
  title: "增长与付费分析",
  desc: "查看注册、核心测评、试用和订阅的转化漏斗，以及用户活跃留存。",
  overview: "运营概览",
  users: "总用户",
  core: "完成核心测评",
  trials: "试用用户",
  stripe: "Stripe 订阅",
  activeToday: "今日活跃",
  active7: "7 日活跃",
  active30: "30 日活跃",
  starts: "测评开始",
  completions: "测评完成",
  abandoned: "弃测",
  activation: "7 日激活",
  activationRate: "激活率 {n}%",
  events: "分析事件",
  funnel: "转化漏斗",
  step: "步骤",
  count: "人数",
  rate: "相对注册转化率",
  retention: "活跃留存",
  cohort: "周 Cohort 留存",
  cohortSignups: "注册",
  weekPrefix: "W{n}",
  coursesCompleted: "课程完成排行",
  course: "课程",
  completedCount: "完成数",
  ratingImpact: "课程评分影响",
  ratingBaselineCount: "起点评分",
  ratingOutcomeCount: "成果评分",
  ratingBothCount: "前后对比",
  ratingAvgDelta: "平均变化",
  ratingCourse: "课程",
  ratingDelta: "变化",
  ratingCount: "样本",
  masteryImpact: "课程掌握度",
  masteryCourse: "课程",
  masteryAvgScore: "平均掌握分",
  masteryCount: "样本",
  masteryReviewAvg: "平均复习轮次",
  recent: "最近事件",
  event: "事件",
  path: "路径",
  time: "时间",
  empty: "暂无事件",
  loadError: "无法加载分析数据",
  retry: "重试",
};

const en: typeof zh = {
  back: "Back",
  title: "Growth & Monetization",
  desc: "Funnel from signup to core assessment, trial, and subscription, plus active-user retention.",
  overview: "Operations Overview",
  users: "Total users",
  core: "Core assessment done",
  trials: "Trials",
  stripe: "Stripe subscriptions",
  activeToday: "Active today",
  active7: "Active 7d",
  active30: "Active 30d",
  starts: "Assessment starts",
  completions: "Assessment done",
  abandoned: "Abandoned",
  activation: "7-day activation",
  activationRate: "Activation {n}%",
  events: "Analytics events",
  funnel: "Conversion funnel",
  step: "Step",
  count: "Users",
  rate: "Signup conversion",
  retention: "Retention",
  cohort: "Weekly cohort retention",
  cohortSignups: "Signups",
  weekPrefix: "W{n}",
  coursesCompleted: "Course completion",
  course: "Course",
  completedCount: "Completed",
  ratingImpact: "Course rating impact",
  ratingBaselineCount: "Baseline ratings",
  ratingOutcomeCount: "Outcome ratings",
  ratingBothCount: "Paired ratings",
  ratingAvgDelta: "Average change",
  ratingCourse: "Course",
  ratingDelta: "Change",
  ratingCount: "Samples",
  masteryImpact: "Course mastery",
  masteryCourse: "Course",
  masteryAvgScore: "Avg mastery",
  masteryCount: "Samples",
  masteryReviewAvg: "Avg reviews",
  recent: "Recent events",
  event: "Event",
  path: "Path",
  time: "Time",
  empty: "No events yet",
  loadError: "Unable to load analytics",
  retry: "Retry",
};

const ja: typeof zh = {
  back: "戻る",
  title: "成長とマネタイズ",
  desc: "登録からコア評価・トライアル・サブスクリプションまでのファネルとアクティブ維持率を確認します。",
  overview: "運用概要",
  users: "総ユーザー",
  core: "コア評価完了",
  trials: "トライアル",
  stripe: "Stripe サブスク",
  activeToday: "今日のアクティブ",
  active7: "7日間アクティブ",
  active30: "30日間アクティブ",
  starts: "評価開始",
  completions: "評価完了",
  abandoned: "離脱",
  activation: "7日アクティベーション",
  activationRate: "アクティベーション率 {n}%",
  events: "分析イベント",
  funnel: "コンバージョンファネル",
  step: "ステップ",
  count: "ユーザー",
  rate: "登録からの変換率",
  retention: "リテンション",
  cohort: "週次コーホート維持率",
  cohortSignups: "登録",
  weekPrefix: "W{n}",
  coursesCompleted: "コース完了ランキング",
  course: "コース",
  completedCount: "完了数",
  ratingImpact: "コース評価のインパクト",
  ratingBaselineCount: "開始時評価",
  ratingOutcomeCount: "成果評価",
  ratingBothCount: "前後ペア",
  ratingAvgDelta: "平均変化",
  ratingCourse: "コース",
  ratingDelta: "変化",
  ratingCount: "サンプル",
  masteryImpact: "コース習熟度",
  masteryCourse: "コース",
  masteryAvgScore: "平均習熟度",
  masteryCount: "サンプル",
  masteryReviewAvg: "平均復習回数",
  recent: "最近のイベント",
  event: "イベント",
  path: "パス",
  time: "時刻",
  empty: "イベントはまだありません",
  loadError: "分析データを読み込めませんでした",
  retry: "再試行",
};

export default function AdminAnalyticsPage() {
  const t = useI18n(zh, en, ja);
  const [data, setData] = useState<AnalyticsSummary | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  function load() {
    fetch("/api/analytics")
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((d) => {
        setData(d);
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
        setError(true);
      });
  }

  useEffect(() => {
    load();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-navy-950 text-white">
        <AppHeader showUser backTo="/admin" backLabel={t.back} />
        <main className="max-w-6xl mx-auto px-6 py-8">
          <div className="animate-pulse space-y-4">
            <div className="h-8 w-56 bg-navy-850/60 rounded-lg" />
            <div className="h-24 bg-navy-850/60 rounded-xl" />
            <div className="h-64 bg-navy-850/60 rounded-xl" />
          </div>
        </main>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="min-h-screen bg-navy-950 text-white">
        <AppHeader showUser backTo="/admin" backLabel={t.back} />
        <div className="flex items-center justify-center" style={{ minHeight: "calc(100vh - 56px)" }}>
          <div className="text-center">
            <p className="text-slate-400 mb-4">{t.loadError}</p>
            <button onClick={() => { setLoading(true); setError(false); load(); }} className="mq-primary-btn px-4 py-2">{t.retry}</button>
          </div>
        </div>
      </div>
    );
  }

  const cards = [
    { label: t.users, value: data.totals.users, icon: <Users className="w-4 h-4" />, accent: "text-indigo-400 bg-indigo-500/15" },
    { label: t.core, value: data.totals.coreAssessments, icon: <Activity className="w-4 h-4" />, accent: "text-cyan-400 bg-cyan-500/15" },
    { label: t.trials, value: data.totals.trials, icon: <Sparkles className="w-4 h-4" />, accent: "text-emerald-400 bg-emerald-500/15" },
    { label: t.stripe, value: data.totals.stripeActive, icon: <CreditCard className="w-4 h-4" />, accent: "text-pink-400 bg-pink-500/15" },
    { label: t.activeToday, value: data.totals.activeToday, icon: <BarChart3 className="w-4 h-4" />, accent: "text-violet-400 bg-violet-500/15" },
    { label: t.starts, value: data.totals.assessmentStarts, icon: <Activity className="w-4 h-4" />, accent: "text-cyan-400 bg-cyan-500/15" },
    { label: t.activation, value: data.totals.activation7 + "/" + data.totals.users, icon: <Users className="w-4 h-4" />, accent: "text-emerald-400 bg-emerald-500/15" },
    { label: t.abandoned, value: data.totals.abandoned, icon: <BarChart3 className="w-4 h-4" />, accent: "text-rose-400 bg-rose-500/15" },
  ];
  const funnelLabels: Record<string, string> = {
    signups: t.users,
    core_assessment: t.core,
    trial_started: t.trials,
    stripe_subscribed: t.stripe,
  };

  return (
    <div className="min-h-screen bg-navy-950 text-white">
      <AppHeader showUser backTo="/admin" backLabel={t.back} />
      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8 animate-fade-in">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-cyan-500/15 text-cyan-400 flex items-center justify-center"><BarChart3 className="w-4 h-4" /></div>
            <div>
              <h1 className="text-2xl font-semibold tracking-tight">{t.title}</h1>
              <p className="text-sm text-slate-400">{t.desc}</p>
            </div>
          </div>
          <Link href="/admin" className="mq-ghost-btn px-3 py-1.5 flex items-center gap-1.5"><ArrowLeft className="w-3.5 h-3.5" />{t.overview}</Link>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-5 gap-3 mb-8">
          {cards.map((card) => (
            <div key={card.label} className="mq-surface rounded-xl p-4">
              <div className={"w-8 h-8 rounded-lg flex items-center justify-center mb-3 " + card.accent}>{card.icon}</div>
              <p className="text-[10px] text-slate-500 mb-1">{card.label}</p>
              <p className="text-2xl font-semibold mq-numeral">{card.value}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <section className="mq-surface rounded-xl p-5">
            <h2 className="text-sm font-semibold mb-4">{t.funnel}</h2>
            <div className="space-y-3">
              {data.funnel.map((step, i) => (
                <div key={step.key} className="flex items-center gap-3">
                  <span className="w-6 text-right text-[10px] text-slate-600 mq-numeral">{i + 1}</span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between text-xs mb-1">
                      <span className="text-slate-300">{funnelLabels[step.key] || step.key}</span>
                      <span className="text-slate-500 mq-numeral">{step.count} · {step.rate}%</span>
                    </div>
                    <div className="h-2 bg-navy-850/60 rounded-full overflow-hidden">
                      <div className="h-full bg-cyan-500/70 rounded-full" style={{ width: step.rate + "%" }} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="mq-surface rounded-xl p-5">
            <h2 className="text-sm font-semibold mb-4">{t.retention}</h2>
            <div className="space-y-3">
              {[
                { label: t.activeToday, value: data.totals.activeToday },
                { label: t.active7, value: data.totals.active7 },
                { label: t.active30, value: data.totals.active30 },
              ].map((row) => (
                <div key={row.label} className="flex items-center justify-between text-xs border-b border-white/5 pb-3 last:border-0">
                  <span className="text-slate-300">{row.label}</span>
                  <span className="text-slate-100 font-semibold mq-numeral">{row.value}</span>
                </div>
              ))}
            </div>
            <p className="mt-5 text-[10px] text-slate-500">Events logged: {data.totals.events}</p>
          </section>
        </div>

        <section className="mq-surface rounded-xl overflow-hidden mb-8">
          <div className="px-5 py-4 border-b border-white/10">
            <h2 className="text-sm font-semibold">{t.cohort}</h2>
            <p className="text-[10px] text-slate-500 mt-1">{t.activationRate.replace("{n}", String(data.totals.users ? Math.round((data.totals.activation7 / data.totals.users) * 100) : 0))}</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-white/10 text-slate-500">
                  <th className="px-5 py-3 font-medium">{t.cohortSignups}</th>
                  {data.cohortRetention[0]?.weeks.map((_, i) => (
                    <th key={i} className="px-3 py-3 font-medium text-right">{t.weekPrefix.replace("{n}", String(i + 1))}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {data.cohortRetention.map((row) => (
                  <tr key={row.cohort} className="border-b border-white/5 last:border-0">
                    <td className="px-5 py-3 text-slate-300">{row.cohort} · {row.signups}</td>
                    {row.weeks.map((active, i) => (
                      <td key={i} className="px-3 py-3 text-right mq-numeral text-slate-400">
                        {row.signups ? Math.round((active / row.signups) * 100) : 0}%
                      </td>
                    ))}
                  </tr>
                ))}
                {data.cohortRetention.length === 0 && (
                  <tr><td colSpan={7} className="px-5 py-8 text-center text-slate-500">—</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </section>

        <section className="mq-surface rounded-xl overflow-hidden mb-8">
          <div className="px-5 py-4 border-b border-white/10">
            <h2 className="text-sm font-semibold">{t.coursesCompleted}</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-white/10 text-slate-500">
                  <th className="px-5 py-3 font-medium">{t.course}</th>
                  <th className="px-5 py-3 font-medium text-right">{t.completedCount}</th>
                </tr>
              </thead>
              <tbody>
                {data.courseStats.map((row) => (
                  <tr key={row.courseId} className="border-b border-white/5 last:border-0">
                    <td className="px-5 py-3 text-slate-300">{row.courseId}</td>
                    <td className="px-5 py-3 text-right mq-numeral text-slate-400">{row.completed}</td>
                  </tr>
                ))}
                {data.courseStats.length === 0 && (
                  <tr><td colSpan={2} className="px-5 py-8 text-center text-slate-500">—</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </section>

        <section className="mq-surface rounded-xl overflow-hidden mb-8">
          <div className="px-5 py-4 border-b border-white/10">
            <h2 className="text-sm font-semibold">{t.ratingImpact}</h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-5 border-b border-white/10">
            <div>
              <p className="text-[10px] text-slate-500 mb-1">{t.ratingBaselineCount}</p>
              <p className="text-xl font-semibold mq-numeral">{data.courseRatings.withBaseline}</p>
            </div>
            <div>
              <p className="text-[10px] text-slate-500 mb-1">{t.ratingOutcomeCount}</p>
              <p className="text-xl font-semibold mq-numeral">{data.courseRatings.withOutcome}</p>
            </div>
            <div>
              <p className="text-[10px] text-slate-500 mb-1">{t.ratingBothCount}</p>
              <p className="text-xl font-semibold mq-numeral">{data.courseRatings.withBoth}</p>
            </div>
            <div>
              <p className="text-[10px] text-slate-500 mb-1">{t.ratingAvgDelta}</p>
              <p className="text-xl font-semibold mq-numeral">
                {data.courseRatings.avgDelta == null ? "—" : (data.courseRatings.avgDelta > 0 ? "+" : "") + data.courseRatings.avgDelta}
              </p>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-white/10 text-slate-500">
                  <th className="px-5 py-3 font-medium">{t.ratingCourse}</th>
                  <th className="px-5 py-3 font-medium text-right">{t.ratingDelta}</th>
                  <th className="px-5 py-3 font-medium text-right">{t.ratingCount}</th>
                </tr>
              </thead>
              <tbody>
                {data.courseRatings.bestCourses.map((row) => (
                  <tr key={row.courseId} className="border-b border-white/5 last:border-0">
                    <td className="px-5 py-3 text-slate-300">{row.courseId}</td>
                    <td className="px-5 py-3 text-right mq-numeral text-emerald-400">{(row.avgDelta > 0 ? "+" : "") + row.avgDelta}</td>
                    <td className="px-5 py-3 text-right mq-numeral text-slate-400">{row.count}</td>
                  </tr>
                ))}
                {data.courseRatings.bestCourses.length === 0 && (
                  <tr><td colSpan={3} className="px-5 py-8 text-center text-slate-500">—</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </section>

        <section className="mq-surface rounded-xl overflow-hidden mb-8">
          <div className="px-5 py-4 border-b border-white/10">
            <h2 className="text-sm font-semibold">{t.masteryImpact}</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-white/10 text-slate-500">
                  <th className="px-5 py-3 font-medium">{t.masteryCourse}</th>
                  <th className="px-5 py-3 font-medium text-right">{t.masteryAvgScore}</th>
                  <th className="px-5 py-3 font-medium text-right">{t.masteryCount}</th>
                  <th className="px-5 py-3 font-medium text-right">{t.masteryReviewAvg}</th>
                </tr>
              </thead>
              <tbody>
                {data.courseMastery.map((row) => (
                  <tr key={row.courseId} className="border-b border-white/5 last:border-0">
                    <td className="px-5 py-3 text-slate-300">{row.courseId}</td>
                    <td className="px-5 py-3 text-right mq-numeral text-cyan-400">{row.avgScore}</td>
                    <td className="px-5 py-3 text-right mq-numeral text-slate-400">{row.count}</td>
                    <td className="px-5 py-3 text-right mq-numeral text-slate-400">{row.avgReviewCount}</td>
                  </tr>
                ))}
                {data.courseMastery.length === 0 && (
                  <tr><td colSpan={4} className="px-5 py-8 text-center text-slate-500">—</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </section>

        <section className="mq-surface rounded-xl overflow-hidden">
          <div className="px-5 py-4 border-b border-white/10">
            <h2 className="text-sm font-semibold">{t.recent}</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-white/10 text-slate-500">
                  <th className="px-5 py-3 font-medium">{t.event}</th>
                  <th className="px-5 py-3 font-medium">{t.path}</th>
                  <th className="px-5 py-3 font-medium">{t.time}</th>
                </tr>
              </thead>
              <tbody>
                {data.recentEvents.map((e) => (
                  <tr key={e.id} className="border-b border-white/5 last:border-0">
                    <td className="px-5 py-3">
                      <span className="text-slate-200">{e.event}</span>
                      {e.email && <span className="ml-2 text-[10px] text-slate-500">{e.email}</span>}
                    </td>
                    <td className="px-5 py-3 text-slate-500">{e.path || "—"}</td>
                    <td className="px-5 py-3 text-slate-500">{new Date(e.createdAt).toLocaleString()}</td>
                  </tr>
                ))}
                {data.recentEvents.length === 0 && (
                  <tr><td colSpan={3} className="px-5 py-8 text-center text-slate-500">—</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  );
}
