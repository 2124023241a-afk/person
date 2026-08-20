"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import AppHeader from "@/components/app-header";
import { useI18n, useLang } from "@/lib/i18n";
import { ArrowRight, BookOpen, Briefcase, CalendarDays, CheckCircle2, FolderKanban, ShieldCheck, Sparkles, Target, TrendingUp } from "lucide-react";

interface TimelineData {
  events: Array<{ id: string; type: string; at: string; titleEn: string; titleZh: string; titleJa: string; score?: number }>;
  stats: { assessments: number; goals: number; coursesDone: number; lessonsDone: number; reviews: number; portfolio: number; streak: number };
  mainBadge: { labelEn: string; labelZh: string; labelJa: string; icon: string } | null;
  norms: { optIn: boolean; contributors: number };
}

const zh = {
  back: "返回",
  title: "成长轨迹",
  subtitle: "你的测评、目标、课程、复盘与作品集都汇成一条可回溯的个人成长线。",
  empty: "还没有成长记录。完成第一项测评后，这里会开始积累你的时间线。",
  goAssess: "去测评中心",
  statsAssessments: "测评次数",
  statsGoals: "目标",
  statsCourses: "完成课程",
  statsLessons: "学习小节",
  statsReviews: "周复盘",
  statsPortfolio: "作品集",
  statsStreak: "连续天数",
  badgeTitle: "当前称号",
  normsTitle: "常模贡献者",
  normsOn: "已开启贡献，平台常模将因你更准。",
  normsOff: "开启常模贡献后，你的报告会使用真实样本百分位。",
  normsCta: "去开启",
  score: "得分",
  typeAssessment: "测评",
  typeGoal: "目标",
  typeCourse: "课程",
  typeLesson: "学习",
  typeReview: "复盘",
  typePortfolio: "作品集",
  typeShare: "分享",
  exportLabel: "导出成长报告",
  exportTitle: "MindQuest Personal Growth Report",
  exportIntro: "Generated from MindQuest growth timeline.",
  exportSectionStats: "Progress",
  exportSectionNorms: "Norm Contribution",
  exportSectionEvents: "Timeline",
  exportFooter: "MindQuest keeps this report as your personal evidence. Results are for self-development and are not a clinical or hiring verdict.",
};

const en: typeof zh = {
  back: "Back",
  title: "Growth Timeline",
  subtitle: "Assessments, goals, courses, reviews, and portfolio evidence become one traceable line of personal growth.",
  empty: "No growth records yet. Complete your first assessment and your timeline will start here.",
  goAssess: "Open Assessment Center",
  statsAssessments: "Assessments",
  statsGoals: "Goals",
  statsCourses: "Courses Done",
  statsLessons: "Lessons",
  statsReviews: "Reviews",
  statsPortfolio: "Portfolio",
  statsStreak: "Day Streak",
  badgeTitle: "Current Title",
  normsTitle: "Norm Contributor",
  normsOn: "Contribution is on. Platform percentiles get more accurate because of you.",
  normsOff: "Turn on norm contribution to use real-sample percentiles in your reports.",
  normsCta: "Enable",
  score: "Score",
  typeAssessment: "Assessment",
  typeGoal: "Goal",
  typeCourse: "Course",
  typeLesson: "Learning",
  typeReview: "Review",
  typePortfolio: "Portfolio",
  typeShare: "Share",
  exportLabel: "Export Growth Report",
  exportTitle: "MindQuest Personal Growth Report",
  exportIntro: "Generated from MindQuest growth timeline.",
  exportSectionStats: "Progress",
  exportSectionNorms: "Norm Contribution",
  exportSectionEvents: "Timeline",
  exportFooter: "MindQuest keeps this report as your personal evidence. Results are for self-development and are not a clinical or hiring verdict.",
};

const ja: typeof zh = {
  back: "戻る",
  title: "成長のタイムライン",
  subtitle: "評価、目標、コース、振り返り、ポートフォリオが、追跡可能な1本の成長ラインになります。",
  empty: "成長記録はまだありません。最初の評価を完了すると、ここからタイムラインが始まります。",
  goAssess: "評価センターを開く",
  statsAssessments: "評価回数",
  statsGoals: "目標",
  statsCourses: "完了コース",
  statsLessons: "学習レッスン",
  statsReviews: "振り返り",
  statsPortfolio: "ポートフォリオ",
  statsStreak: "連続日数",
  badgeTitle: "現在の称号",
  normsTitle: "常模貢献者",
  normsOn: "貢献がオンです。プラットフォーム常模がより正確になります。",
  normsOff: "常模への貢献をオンにすると、実際のサンプルに基づくパーセンタイルが使われます。",
  normsCta: "有効にする",
  score: "スコア",
  typeAssessment: "評価",
  typeGoal: "目標",
  typeCourse: "コース",
  typeLesson: "学習",
  typeReview: "振り返り",
  typePortfolio: "ポートフォリオ",
  typeShare: "共有",
  exportLabel: "成長レポートを出力",
  exportTitle: "MindQuest個人成長レポート",
  exportIntro: "MindQuestの成長タイムラインから生成されました。",
  exportSectionStats: "進捗",
  exportSectionNorms: "常模貢献",
  exportSectionEvents: "タイムライン",
  exportFooter: "このレポートは個人の証拠として保持されます。自己啓発用であり、臨床診断や採用判断ではありません。",
};

const TYPE_ICON: Record<string, React.ReactNode> = {
  assessment: <Target className="w-3.5 h-3.5" />,
  goal: <CheckCircle2 className="w-3.5 h-3.5" />,
  course: <BookOpen className="w-3.5 h-3.5" />,
  lesson: <BookOpen className="w-3.5 h-3.5" />,
  review: <TrendingUp className="w-3.5 h-3.5" />,
  portfolio: <FolderKanban className="w-3.5 h-3.5" />,
  share: <Briefcase className="w-3.5 h-3.5" />,
  "coach-report": <Sparkles className="w-3.5 h-3.5" />,
};

const TYPE_COLOR: Record<string, string> = {
  assessment: "text-indigo-400 bg-indigo-500/10 border-indigo-500/20",
  goal: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
  course: "text-cyan-400 bg-cyan-500/10 border-cyan-500/20",
  lesson: "text-sky-400 bg-sky-500/10 border-sky-500/20",
  review: "text-amber-400 bg-amber-500/10 border-amber-500/20",
  portfolio: "text-teal-400 bg-teal-500/10 border-teal-500/20",
  share: "text-violet-400 bg-violet-500/10 border-violet-500/20",
  "coach-report": "text-fuchsia-400 bg-fuchsia-500/10 border-fuchsia-500/20",
};

export default function TimelinePage() {
  const t = useI18n(zh, en, ja);
  const { lang } = useLang();
  const [data, setData] = useState<TimelineData | null>(null);

  useEffect(() => {
    fetch("/api/growth/timeline").then((r) => r.json()).then(setData).catch(() => setData(null));
  }, []);

  if (!data) return <div className="min-h-screen bg-navy-950 flex items-center justify-center"><div className="w-5 h-5 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin" /></div>;
  const zhMode = lang === "zh";
  const title = (e: TimelineData["events"][number]) => (zhMode ? e.titleZh : lang === "ja" ? e.titleJa : e.titleEn);
  const stats = [
    { label: t.statsAssessments, value: data.stats.assessments },
    { label: t.statsGoals, value: data.stats.goals },
    { label: t.statsCourses, value: data.stats.coursesDone },
    { label: t.statsLessons, value: data.stats.lessonsDone },
    { label: t.statsReviews, value: data.stats.reviews },
    { label: t.statsPortfolio, value: data.stats.portfolio },
    { label: t.statsStreak, value: data.stats.streak },
  ];

  function exportReport() {
    if (!data) return;
    const lines = [
      `# ${t.exportTitle}`,
      "",
      `${t.exportIntro} · ${new Date().toLocaleString()}`,
      "",
      `## ${t.exportSectionStats}`,
      ...stats.map((s) => `- ${s.label}: ${s.value}`),
      "",
      `## ${t.exportSectionNorms}`,
      `- ${t.normsTitle}: ${data.norms.optIn ? t.normsOn : t.normsOff}`,
      `- contributors: ${data.norms.contributors}`,
      "",
      `## ${t.exportSectionEvents}`,
      ...(data.events.length === 0 ? ["-"] : data.events.map((e) => `- ${new Date(e.at).toISOString()} · ${title(e)}${e.score != null ? ` · ${t.score} ${e.score}` : ""}`)),
      "",
      t.exportFooter,
    ];
    const blob = new Blob([lines.join("\n")], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "mindquest-growth-report.md";
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="min-h-screen bg-navy-950 text-white">
      <AppHeader showUser backTo="/dashboard" backLabel={t.back} />
      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8 animate-fade-in">
        <div className="mq-page-head">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <CalendarDays className="w-5 h-5 text-indigo-400" />
              <h1 className="text-2xl font-semibold">{t.title}</h1>
            </div>
            <p>{t.subtitle}</p>
          </div>
          {data.mainBadge && (
            <span className="mq-badge text-amber-300 border-amber-500/25 bg-amber-500/10">
              <Sparkles className="w-3 h-3" />{t.badgeTitle}: {zhMode ? data.mainBadge.labelZh : lang === "ja" ? data.mainBadge.labelJa : data.mainBadge.labelEn}
            </span>
          )}
          <button onClick={exportReport} className="mq-ghost-btn px-3 py-2 text-xs">
            <Briefcase className="w-3.5 h-3.5" />{t.exportLabel}
          </button>
        </div>

        <section className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3 mb-8">
          {stats.map((item) => (
            <div key={item.label} className="mq-surface mq-stat-card">
              <div>
                <p className="mq-stat-label">{item.label}</p>
                <p className="mq-stat-value mq-numeral">{item.value}</p>
              </div>
            </div>
          ))}
        </section>

        <section className="mq-surface rounded-xl p-5 mb-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <div>
                <p className="text-sm font-semibold">{t.normsTitle}</p>
                <p className="text-xs text-slate-400 mt-0.5">{data.norms.optIn ? t.normsOn : t.normsOff}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="mq-badge text-slate-300">{data.norms.contributors} contributors</span>
              {!data.norms.optIn && <Link href="/profile" className="mq-ghost-btn px-3 py-2 text-xs">{t.normsCta}</Link>}
            </div>
          </div>
        </section>

        {data.events.length === 0 ? (
          <div className="mq-surface rounded-xl p-12 text-center">
            <CalendarDays className="w-10 h-10 text-slate-600 mx-auto mb-4" />
            <p className="text-sm text-slate-400 max-w-md mx-auto">{t.empty}</p>
            <Link href="/assessments" className="mq-primary-btn px-5 py-2.5 mt-6">{t.goAssess}<ArrowRight className="w-3.5 h-3.5" /></Link>
          </div>
        ) : (
          <div className="relative pl-6">
            <div className="absolute left-[7px] top-2 bottom-2 w-px bg-white/10" />
            <div className="space-y-3">
              {data.events.map((event) => (
                <div key={event.id} className="relative mq-surface rounded-xl px-4 py-3">
                  <span className={"absolute -left-[23px] top-4 w-4 h-4 rounded-full border flex items-center justify-center " + (TYPE_COLOR[event.type] || "text-slate-400 bg-white/5 border-white/15")}>
                    {TYPE_ICON[event.type] || <span className="w-1 h-1 rounded-full bg-current" />}
                  </span>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-sm font-medium text-slate-200 break-words">{title(event)}</p>
                    {event.score != null && <span className="text-xs font-semibold text-indigo-300 mq-numeral">{t.score} {event.score}</span>}
                  </div>
                  <p className="text-[10px] text-slate-500 mt-1">{new Date(event.at).toLocaleString(zhMode ? "zh-CN" : lang === "ja" ? "ja-JP" : "en-US")}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
