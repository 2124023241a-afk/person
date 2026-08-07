"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import AppHeader from "@/components/app-header";
import { useI18n, useLang } from "@/lib/i18n";
import { COURSE_LIBRARY } from "@/lib/courses";
import { COURSE_TITLE_JA, COURSE_META_JA } from "@/lib/courses-ja";
import { ArrowRight, BookOpen } from "lucide-react";

type CourseStatus = "saved" | "in-progress" | "done";

const zh = {
  back: "返回",
  title: "课程库",
  desc: "所有推荐课程都在这里，按类别筛选，继续你的学习路径。",
  all: "全部",
  soft: "软技能",
  technical: "技术",
  career: "职业",
  wellbeing: "健康",
  open: "进入课程",
  lessons: "课时 {n}/{total}",
  completed: "已完成",
  learning: "学习中",
  saved: "已保存",
  empty: "暂无可显示的课程",
};

const en: typeof zh = {
  back: "Back",
  title: "Course Library",
  desc: "All recommended courses in one place. Filter by category and keep learning.",
  all: "All",
  soft: "Soft Skills",
  technical: "Technical",
  career: "Career",
  wellbeing: "Wellbeing",
  open: "Open Course",
  lessons: "Lessons {n}/{total}",
  completed: "Completed",
  learning: "In progress",
  saved: "Saved",
  empty: "No courses to show",
};

const ja: typeof zh = {
  back: "戻る",
  title: "コースライブラリ",
  desc: "すべてのおすすめコースをここにまとめました。カテゴリで絞り込んで学習を続けましょう。",
  all: "すべて",
  soft: "ソフトスキル",
  technical: "テクニカル",
  career: "キャリア",
  wellbeing: "ウェルビーイング",
  open: "コースを開く",
  lessons: "レッスン {n}/{total}",
  completed: "完了",
  learning: "学習中",
  saved: "保存済み",
  empty: "表示できるコースがありません",
};

const CATEGORY_LABEL: Record<string, { zh: string; en: string; ja: string }> = {
  "soft-skill": { zh: "软技能", en: "Soft Skills", ja: "ソフトスキル" },
  technical: { zh: "技术", en: "Technical", ja: "テクニカル" },
  career: { zh: "职业", en: "Career", ja: "キャリア" },
  wellbeing: { zh: "健康", en: "Wellbeing", ja: "ウェルビーイング" },
};

export default function CourseLibraryPage() {
  const t = useI18n(zh, en, ja);
  const { lang } = useLang();
  const zhMode = lang === "zh";
  const [progress, setProgress] = useState<Record<string, CourseStatus>>({});
  const [lessonProgress, setLessonProgress] = useState<Record<string, { completed: number; total: number }>>({});
  const [filter, setFilter] = useState("all");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/growth/progress")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        const map: Record<string, CourseStatus> = {};
        for (const item of data?.progress || []) map[item.courseId] = item.status;
        setProgress(map);
        setLessonProgress(data?.lessonProgress || {});
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const categories = [
    { key: "all", label: t.all },
    { key: "soft-skill", label: t.soft },
    { key: "technical", label: t.technical },
    { key: "career", label: t.career },
    { key: "wellbeing", label: t.wellbeing },
  ];
  const courses = COURSE_LIBRARY.filter((c) => filter === "all" || c.category === filter);
  const doneCount = COURSE_LIBRARY.filter((c) => progress[c.id] === "done").length;

  return (
    <div className="min-h-screen bg-navy-950 text-white">
      <AppHeader showUser backTo="/growth" backLabel={t.back} />
      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8 animate-fade-in">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-indigo-500/15 text-indigo-400 flex items-center justify-center"><BookOpen className="w-4 h-4" /></div>
            <div>
              <h1 className="text-2xl font-semibold tracking-tight">{t.title}</h1>
              <p className="text-sm text-slate-400">{t.desc}</p>
            </div>
          </div>
          <span className="text-xs text-slate-400">{t.completed} {doneCount}/{COURSE_LIBRARY.length}</span>
        </div>

        <div className="flex flex-wrap gap-2 mb-8">
          {categories.map((category) => (
            <button
              key={category.key}
              onClick={() => setFilter(category.key)}
              className={"text-xs px-3 py-1.5 rounded-lg border font-medium transition-colors " + (filter === category.key ? "bg-indigo-500/15 text-indigo-400 border-indigo-500/30" : "text-slate-400 border-slate-700 hover:text-slate-200")}
            >
              {category.label}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="animate-pulse space-y-4"><div className="h-28 mq-skeleton rounded-xl" /><div className="h-28 mq-skeleton rounded-xl" /></div>
        ) : courses.length === 0 ? (
          <div className="rounded-xl border border-dashed border-navy-700/60 bg-navy-900/40 p-8 text-center"><p className="text-xs text-slate-500">{t.empty}</p></div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {courses.map((course) => {
              const status = progress[course.id] || "saved";
              const lessons = lessonProgress[course.id];
              const pct = lessons?.total ? Math.round((lessons.completed / lessons.total) * 100) : 0;
              const category = CATEGORY_LABEL[course.category] || CATEGORY_LABEL["soft-skill"];
              return (
                <article key={course.id} className="mq-surface mq-surface-hover rounded-xl p-5">
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <h2 className="text-sm font-semibold">{lang === "ja" ? (COURSE_TITLE_JA[course.id] || course.titleEn) : zhMode ? course.titleZh : course.titleEn}</h2>
                    <span className={"text-[10px] px-2 py-0.5 rounded-full border shrink-0 " + (status === "done" ? "text-emerald-400 border-emerald-500/25 bg-emerald-500/10" : status === "in-progress" ? "text-amber-400 border-amber-500/25 bg-amber-500/10" : "text-slate-400 border-slate-600 bg-slate-500/10")}>
                      {status === "done" ? t.completed : status === "in-progress" ? t.learning : t.saved}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2 text-[10px] text-slate-500 mb-3">
                    <span>{lang === "ja" ? (COURSE_META_JA[course.id]?.providerJa || course.providerEn) : zhMode ? course.providerZh : course.providerEn}</span>
                    <span>·</span>
                    <span>{lang === "ja" ? category.ja : zhMode ? category.zh : category.en}</span>
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed mb-3">{lang === "ja" ? (COURSE_META_JA[course.id]?.whyJa || course.whyEn) : zhMode ? course.whyZh : course.whyEn}</p>
                  {lessons?.total ? (
                    <div className="mb-4">
                      <div className="flex items-center justify-between text-[10px] text-slate-500 mb-1">
                        <span>{t.lessons.replace("{n}", String(lessons.completed)).replace("{total}", String(lessons.total))}</span>
                        <span>{pct}%</span>
                      </div>
                      <div className="mq-progress"><span style={{ width: pct + "%" }} /></div>
                    </div>
                  ) : null}
                  <Link href={`/growth/courses/${course.id}`} className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 hover:bg-indigo-500/20 transition-colors">
                    {t.open}<ArrowRight className="w-3 h-3" />
                  </Link>
                </article>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}
