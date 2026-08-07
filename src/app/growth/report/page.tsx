"use client";

import { useEffect, useState } from "react";
import AppHeader from "@/components/app-header";
import { useI18n } from "@/lib/i18n";
import { CheckCircle2, Flame, GraduationCap, Sparkles, Target, TrendingUp } from "lucide-react";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

interface MonthlyData {
  periodStart: string;
  assessmentsInPeriod: number;
  assessmentsTotal: number;
  activeDays: number;
  activityDays: string[];
  streak: number;
  lessonsInPeriod: number;
  lessonsTotal: number;
  goalsDoneInPeriod: number;
  goalsTotal: number;
  reviewsInPeriod: number;
  reviewsTotal: number;
  previous: {
    assessmentsInPeriod: number;
    lessonsInPeriod: number;
    goalsDoneInPeriod: number;
    reviewsInPeriod: number;
    activeDays: number;
  } | null;
}

const zh = {
  back: "返回",
  title: "月度成长报告",
  subtitle: "过去 30 天的行动、完成与节奏。",
  assessments: "测评完成",
  lessons: "课时完成",
  goals: "目标完成",
  reviews: "复盘次数",
  activeDays: "活跃天数",
  streak: "当前连续",
  milestonesTitle: "里程碑",
  week1: "第 1 周",
  week2: "第 2 周",
  week3: "第 3 周",
  week4: "第 4 周",
  activityTitle: "每周活跃",
  empty: "还没有记录，完成一次成长动作后这里会出现数据。",
  milestoneStreak7: "连续成长 7 天",
  milestoneStreak30: "连续成长 30 天",
  milestoneFirstLesson: "完成第一门课程",
  milestoneFirstReview: "完成第一次周复盘",
  milestoneFirstGoal: "完成第一个目标",
  vsPrevious: "较上期 {n}",
  same: "与上期持平",
};

const en: typeof zh = {
  back: "Back",
  title: "Monthly Growth Report",
  subtitle: "Your actions, completions, and rhythm over the last 30 days.",
  assessments: "Assessments",
  lessons: "Lessons",
  goals: "Goals",
  reviews: "Reviews",
  activeDays: "Active days",
  streak: "Current streak",
  milestonesTitle: "Milestones",
  week1: "Week 1",
  week2: "Week 2",
  week3: "Week 3",
  week4: "Week 4",
  activityTitle: "Weekly Activity",
  empty: "No data yet. Complete one growth action and this report will start to fill in.",
  milestoneStreak7: "7-day growth streak",
  milestoneStreak30: "30-day growth streak",
  milestoneFirstLesson: "First course completed",
  milestoneFirstReview: "First weekly review",
  milestoneFirstGoal: "First goal completed",
  vsPrevious: "{n} vs last period",
  same: "Same as last period",
};

const ja: typeof zh = {
  back: "戻る",
  title: "月次成長レポート",
  subtitle: "過去30日間の行動・完了・リズムを振り返ります。",
  assessments: "テスト完了",
  lessons: "レッスン完了",
  goals: "目標完了",
  reviews: "レビュー回数",
  activeDays: "アクティブ日数",
  streak: "現在の連続記録",
  milestonesTitle: "マイルストーン",
  week1: "第1週",
  week2: "第2週",
  week3: "第3週",
  week4: "第4週",
  activityTitle: "週間アクティビティ",
  empty: "まだデータがありません。成長アクションを1つ完了すると表示されます。",
  milestoneStreak7: "7日連続の成長",
  milestoneStreak30: "30日連続の成長",
  milestoneFirstLesson: "最初のコース完了",
  milestoneFirstReview: "最初の週間レビュー",
  milestoneFirstGoal: "最初の目標達成",
  vsPrevious: "前回比 {n}",
  same: "前回と同じ",
};

export default function MonthlyGrowthReport() {
  const t = useI18n(zh, en, ja);
  const [data, setData] = useState<MonthlyData | null>(null);
  const [now] = useState(() => Date.now());

  useEffect(() => {
    fetch("/api/growth/monthly")
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => setData(d))
      .catch(() => setData(null));
  }, []);

  if (!data) {
    return <div className="min-h-screen bg-navy-950 flex items-center justify-center"><div className="w-5 h-5 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin" /></div>;
  }

  const buckets = [0, 0, 0, 0];
  for (const day of data.activityDays || []) {
    const diff = Math.floor((now - new Date(day + "T12:00:00").getTime()) / (7 * 86400000));
    if (diff >= 0 && diff < 4) buckets[3 - diff] += 1;
  }
  const chartData = [
    { name: t.week1, count: buckets[0] },
    { name: t.week2, count: buckets[1] },
    { name: t.week3, count: buckets[2] },
    { name: t.week4, count: buckets[3] },
  ];
  const milestones = [
    { done: data.streak >= 7, label: t.milestoneStreak7 },
    { done: data.streak >= 30, label: t.milestoneStreak30 },
    { done: data.lessonsTotal >= 1, label: t.milestoneFirstLesson },
    { done: data.reviewsTotal >= 1, label: t.milestoneFirstReview },
    { done: data.goalsTotal >= 1, label: t.milestoneFirstGoal },
  ];

  const cards = [
    { label: t.assessments, value: `${data.assessmentsInPeriod}/${data.assessmentsTotal}`, icon: <Sparkles className="w-4 h-4" />, accent: "text-indigo-400 bg-indigo-500/15" },
    { label: t.lessons, value: `${data.lessonsInPeriod}/${data.lessonsTotal}`, icon: <GraduationCap className="w-4 h-4" />, accent: "text-cyan-400 bg-cyan-500/15" },
    { label: t.goals, value: `${data.goalsDoneInPeriod}/${data.goalsTotal}`, icon: <Target className="w-4 h-4" />, accent: "text-emerald-400 bg-emerald-500/15" },
    { label: t.reviews, value: String(data.reviewsInPeriod), icon: <CheckCircle2 className="w-4 h-4" />, accent: "text-amber-400 bg-amber-500/15" },
    { label: t.activeDays, value: String(data.activeDays), icon: <TrendingUp className="w-4 h-4" />, accent: "text-pink-400 bg-pink-500/15" },
    { label: t.streak, value: String(data.streak), icon: <Flame className="w-4 h-4" />, accent: "text-orange-400 bg-orange-500/15" },
  ];

  const deltas: Array<number | null> = data.previous
    ? [
        data.assessmentsInPeriod - data.previous.assessmentsInPeriod,
        data.lessonsInPeriod - data.previous.lessonsInPeriod,
        data.goalsDoneInPeriod - data.previous.goalsDoneInPeriod,
        data.reviewsInPeriod - data.previous.reviewsInPeriod,
        data.activeDays - data.previous.activeDays,
        null,
      ]
    : [null, null, null, null, null, null];

  return (
    <div className="min-h-screen bg-navy-950 text-white">
      <AppHeader showUser backTo="/growth" backLabel={t.back} />
      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8 animate-fade-in">
        <div className="flex items-center gap-2 mb-2">
          <div className="w-8 h-8 rounded-lg bg-indigo-500/15 text-indigo-400 flex items-center justify-center"><TrendingUp className="w-4 h-4" /></div>
          <h1 className="text-2xl font-semibold tracking-tight">{t.title}</h1>
        </div>
        <p className="text-sm text-slate-400 mb-8">{t.subtitle}</p>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 mb-8">
          {cards.map((c, index) => (
            <div key={c.label} className="mq-surface rounded-xl p-4">
              <div className={"w-8 h-8 rounded-lg flex items-center justify-center mb-3 " + c.accent}>{c.icon}</div>
              <p className="text-[10px] text-slate-500 mb-1">{c.label}</p>
              <p className="text-xl font-semibold mq-numeral">{c.value}</p>
              {deltas[index] != null && (
                <p className={"text-[10px] mt-1 mq-numeral " + (deltas[index] > 0 ? "text-emerald-400" : deltas[index] < 0 ? "text-rose-400" : "text-slate-500")}>
                  {deltas[index] === 0 ? t.same : t.vsPrevious.replace("{n}", String(deltas[index] > 0 ? "+" + deltas[index] : deltas[index]))}
                </p>
              )}
            </div>
          ))}
        </div>

        <section className="mb-8 rounded-xl mq-surface p-5">
          <h2 className="text-sm font-semibold mb-4">{t.activityTitle}</h2>
          {data.activeDays > 0 ? (
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={chartData}>
                <CartesianGrid stroke="#24252a" strokeDasharray="3 3" />
                <XAxis dataKey="name" tick={{ fill: "#9b9ca1", fontSize: 10 }} />
                <YAxis allowDecimals={false} tick={{ fill: "#9b9ca1", fontSize: 10 }} />
                <Tooltip contentStyle={{ backgroundColor: "#101321", border: "1px solid #2b2f3a", borderRadius: 12, fontSize: 12 }} />
                <Bar dataKey="count" fill="#43c9bc" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <p className="text-xs text-slate-500 py-10 text-center">{t.empty}</p>
          )}
        </section>

        <section className="rounded-xl mq-surface p-5">
          <h2 className="text-sm font-semibold mb-4">{t.milestonesTitle}</h2>
          <div className="space-y-2">
            {milestones.map((m) => (
              <div key={m.label} className="flex items-center gap-2 text-xs">
                <CheckCircle2 className={"w-3.5 h-3.5 shrink-0 " + (m.done ? "text-emerald-400" : "text-slate-600")} />
                <span className={m.done ? "text-slate-200" : "text-slate-500"}>{m.label}</span>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
