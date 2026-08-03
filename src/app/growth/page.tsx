"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import AppHeader from "@/components/app-header";
import { useI18n } from "@/lib/i18n";
import type { CourseRecommendation } from "@/lib/courses";
import { TRAIT_LABELS } from "@/lib/job-fit";
import type { JobFitReport } from "@/lib/job-fit";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  Flag,
  GraduationCap,
  PenLine,
  Send,
  Sparkles,
  TrendingUp,
  Users,
} from "lucide-react";

interface PublicStory {
  id: string;
  title: string;
  content: string;
  tags: string;
  titleEn?: string | null;
  contentEn?: string | null;
  tagsEn?: string | null;
  roleKey: string | null;
  author: string;
  createdAt: string;
  isSample?: boolean;
}

type CourseStatus = "saved" | "in-progress" | "done";

const zh = {
  back: "返回",
  title: "个人成长",
  subtitle: "根据你的测评结果学习、记录进度，也看看别人如何一步步实现自我成长。",
  statsAssessments: "测评完成",
  statsLearning: "学习中",
  statsDone: "已完成",
  statsStories: "成长故事",
  startTitle: "成长起点",
  startDesc: "先看懂你的优势与方向，再选择一条路径开始行动。",
  talentLink: "查看人才档案",
  planLink: "30 天成长计划",
  planNote: "综合报告解锁完整行动清单",
  coursesTitle: "推荐课程",
  coursesDesc: "来自你的岗位匹配与成长空间，加入清单后随时回来继续。",
  courseLevel: "难度",
  courseDuration: "时长",
  courseProvider: "提供方",
  save: "想学",
  learning: "学习中",
  doneLabel: "已完成",
  storiesTitle: "他人的成长之路",
  storiesDesc: "匿名展示真实成长经验。你也可以分享自己的路径，帮助下一个正在探索的人。",
  sampleTag: "示例",
  report: "举报",
  reportConfirm: "确认举报这条故事？累计 3 次举报后将自动隐藏。",
  reported: "已举报，感谢反馈。",
  storyFormTitle: "分享你的成长故事",
  storyTitleLabel: "标题",
  storyTitlePlaceholder: "例如：我用三个月补齐了沟通短板",
  storyContentLabel: "你的路径",
  storyContentPlaceholder: "你是怎么开始的？做了哪些测评、课程或行动？结果如何？",
  storyTagsLabel: "标签（用逗号分隔）",
  storyTagsPlaceholder: "例如：转岗, 数据, 自律",
  storyTitleEnLabel: "英文标题（可选）",
  storyTitleEnPlaceholder: "例如：From unclear direction to product manager",
  storyContentEnLabel: "英文版本路径（可选）",
  storyContentEnPlaceholder: "用英文写下你的路径，方便更多读者阅读。",
  storyTagsEnLabel: "英文标签（可选）",
  storyTagsEnPlaceholder: "e.g. career change, data, habits",
  submitStory: "发布故事",
  storyError: "标题和内容不能为空",
  storySaved: "发布成功，感谢分享",
  growthNoteTitle: "成长说明",
  growthNote: "课程推荐基于你的测评结果与人才档案；成长故事会匿名展示，发布后仅保留脱敏昵称与内容，不显示邮箱。",
  loadError: "无法加载成长页面",
  retry: "重试",
};

const en: typeof zh = {
  back: "Back",
  title: "Personal Growth",
  subtitle: "Learn from your results, track progress, and see how other people grow step by step.",
  statsAssessments: "Assessments",
  statsLearning: "Learning",
  statsDone: "Completed",
  statsStories: "Stories",
  startTitle: "Where to Start",
  startDesc: "Understand your strengths and directions first, then pick one path and start acting.",
  talentLink: "View Talent Profile",
  planLink: "30-Day Growth Plan",
  planNote: "Full action plan unlocks with the integrated report",
  coursesTitle: "Recommended Courses",
  coursesDesc: "Selected from your role fit and growth areas. Save them and come back anytime.",
  courseLevel: "Level",
  courseDuration: "Duration",
  courseProvider: "Provider",
  save: "Save",
  learning: "Learning",
  doneLabel: "Done",
  storiesTitle: "How Others Grow",
  storiesDesc: "Anonymous growth stories. Share your own path to help the next person exploring theirs.",
  sampleTag: "Sample",
  report: "Report",
  reportConfirm: "Report this story? It will be hidden after 3 reports.",
  reported: "Reported. Thank you for your feedback.",
  storyFormTitle: "Share Your Growth Story",
  storyTitleLabel: "Title",
  storyTitlePlaceholder: "e.g. How I closed my communication gap in three months",
  storyContentLabel: "Your path",
  storyContentPlaceholder: "How did you start? Which assessments, courses, or actions helped? What changed?",
  storyTagsLabel: "Tags (comma separated)",
  storyTagsPlaceholder: "e.g. career change, data, habits",
  storyTitleEnLabel: "English title (optional)",
  storyTitleEnPlaceholder: "e.g. From unclear direction to product manager",
  storyContentEnLabel: "English version of your path (optional)",
  storyContentEnPlaceholder: "Write your path in English so more readers can follow it.",
  storyTagsEnLabel: "English tags (optional)",
  storyTagsEnPlaceholder: "e.g. career change, data, habits",
  submitStory: "Publish story",
  storyError: "Title and content are required",
  storySaved: "Published. Thank you for sharing.",
  growthNoteTitle: "About Growth",
  growthNote: "Course recommendations are based on your assessment results and talent profile. Stories are shown anonymously without your email.",
  loadError: "Unable to load the growth page",
  retry: "Retry",
};

function Skeleton() {
  return (
    <div className="min-h-screen bg-navy-950 text-white">
      <AppHeader showUser backTo="/dashboard" />
      <main className="max-w-5xl mx-auto px-6 py-8">
        <div className="animate-pulse space-y-4">
          <div className="h-8 w-56 bg-navy-850/60 rounded-lg" />
          <div className="h-4 w-80 bg-navy-850/60 rounded-lg" />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[0, 1, 2, 3].map((i) => <div key={i} className="h-24 bg-navy-850/60 rounded-xl" />)}
          </div>
          <div className="h-72 bg-navy-850/60 rounded-xl" />
          <div className="h-56 bg-navy-850/60 rounded-xl" />
        </div>
      </main>
    </div>
  );
}

export default function GrowthPage() {
  const t = useI18n(zh, en);
  const zhMode = t === zh;
  const [job, setJob] = useState<(JobFitReport & { courses: CourseRecommendation[] }) | null>(null);
  const [progress, setProgress] = useState<Record<string, CourseStatus>>({});
  const [stories, setStories] = useState<PublicStory[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [tags, setTags] = useState("");
  const [titleEn, setTitleEn] = useState("");
  const [contentEn, setContentEn] = useState("");
  const [tagsEn, setTagsEn] = useState("");
  const [storyMsg, setStoryMsg] = useState("");
  const [reportedMsg, setReportedMsg] = useState("");
  const [submitting, setSubmitting] = useState(false);

  function load() {
    Promise.all([
      fetch("/api/report/job-fit").then((r) => (r.ok ? r.json() : null)),
      fetch("/api/growth/progress").then((r) => (r.ok ? r.json() : null)),
      fetch("/api/growth/stories").then((r) => (r.ok ? r.json() : null)),
    ])
      .then(([jobData, progressData, storiesData]) => {
        setJob(jobData);
        const map: Record<string, CourseStatus> = {};
        for (const item of progressData?.progress || []) map[item.courseId] = item.status;
        setProgress(map);
        setStories(storiesData?.stories || []);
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

  async function setStatus(courseId: string, status: CourseStatus) {
    const res = await fetch("/api/growth/progress", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ courseId, status }),
    });
    if (res.ok) {
      const data = await res.json();
      const map: Record<string, CourseStatus> = {};
      for (const item of data.progress) map[item.courseId] = item.status;
      setProgress(map);
    }
  }

  async function submitStory() {
    if (!title.trim() || !content.trim()) {
      setStoryMsg(t.storyError);
      return;
    }
    setSubmitting(true);
    setStoryMsg("");
    try {
      const res = await fetch("/api/growth/stories", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, content, tags, titleEn, contentEn, tagsEn }),
      });
      if (res.ok) {
        const data = await res.json();
        setStories([data.story, ...stories]);
        setTitle("");
        setContent("");
        setTags("");
        setTitleEn("");
        setContentEn("");
        setTagsEn("");
        setStoryMsg(t.storySaved);
      } else {
        setStoryMsg(t.storyError);
      }
    } finally {
      setSubmitting(false);
    }
  }

  async function reportStory(id: string) {
    if (!window.confirm(t.reportConfirm)) return;
    const res = await fetch(`/api/growth/stories/${id}/report`, { method: "POST" });
    if (res.ok) {
      setStories((prev) => prev.filter((s) => s.id !== id));
      setReportedMsg(t.reported);
    }
  }

  if (loading) return <Skeleton />;

  if (error || !job) {
    return (
      <div className="min-h-screen bg-navy-950 text-white">
        <AppHeader showUser backTo="/dashboard" backLabel={t.back} />
        <div className="flex items-center justify-center" style={{ minHeight: "calc(100vh - 56px)" }}>
          <div className="text-center">
            <p className="text-slate-400 mb-4">{t.loadError}</p>
            <button onClick={() => window.location.reload()} className="px-4 py-2 rounded-lg bg-indigo-500 text-white text-sm font-semibold hover:bg-indigo-400 transition-colors">{t.retry}</button>
          </div>
        </div>
      </div>
    );
  }

  const statusCount = (s: CourseStatus) => Object.values(progress).filter((v) => v === s).length;
  const courseStatus = (id: string): CourseStatus => progress[id] || "saved";

  return (
    <div className="min-h-screen bg-navy-950 text-white">
      <AppHeader showUser backTo="/dashboard" backLabel={t.back} />
      <main className="max-w-5xl mx-auto px-6 py-8 animate-fade-in">
        <div className="flex items-center gap-2 mb-2">
          <div className="w-8 h-8 rounded-lg bg-emerald-500/15 text-emerald-400 flex items-center justify-center"><TrendingUp className="w-4 h-4" /></div>
          <h1 className="text-2xl font-semibold tracking-tight">{t.title}</h1>
        </div>
        <p className="text-sm text-slate-400 mb-8">{t.subtitle}</p>

        <section className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
          {[
            { label: t.statsAssessments, value: job.completion + "/6", icon: <CheckCircle2 className="w-4 h-4 text-emerald-400" /> },
            { label: t.statsLearning, value: statusCount("in-progress"), icon: <Clock className="w-4 h-4 text-amber-400" /> },
            { label: t.statsDone, value: statusCount("done"), icon: <GraduationCap className="w-4 h-4 text-cyan-400" /> },
            { label: t.statsStories, value: stories.length, icon: <Users className="w-4 h-4 text-pink-400" /> },
          ].map((s) => (
            <div key={s.label} className="bg-navy-900/80 border border-navy-800/50 rounded-xl p-4">
              <div className="flex items-center gap-2 mb-2">{s.icon}<p className="text-[10px] text-slate-500 uppercase tracking-wider">{s.label}</p></div>
              <p className="text-2xl font-bold">{s.value}</p>
            </div>
          ))}
        </section>

        <section className="bg-navy-900/80 border border-navy-800/50 rounded-xl p-6 mb-8">
          <div className="flex items-center gap-2 mb-1">
            <Sparkles className="w-4 h-4 text-indigo-400" />
            <h2 className="text-sm font-semibold">{t.startTitle}</h2>
          </div>
          <p className="text-xs text-slate-500 mb-5">{t.startDesc}</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Link href="/report/talent" className="flex items-center justify-between gap-3 p-4 rounded-xl border border-emerald-500/25 bg-emerald-500/5 hover:border-emerald-500/40 transition-colors">
              <div>
                <p className="text-sm font-semibold">{t.talentLink}</p>
                <p className="text-xs text-slate-500 mt-0.5">{t.startDesc}</p>
              </div>
              <ArrowRight className="w-4 h-4 text-emerald-400 shrink-0" />
            </Link>
            <Link href="/report/integrated" className="flex items-center justify-between gap-3 p-4 rounded-xl border border-indigo-500/25 bg-indigo-500/5 hover:border-indigo-500/40 transition-colors">
              <div>
                <p className="text-sm font-semibold">{t.planLink}</p>
                <p className="text-xs text-slate-500 mt-0.5">{t.planNote}</p>
              </div>
              <ArrowRight className="w-4 h-4 text-indigo-400 shrink-0" />
            </Link>
          </div>
        </section>

        <section className="mb-8">
          <div className="flex items-center gap-2 mb-1">
            <BookOpen className="w-4 h-4 text-amber-400" />
            <h2 className="text-sm font-semibold">{t.coursesTitle}</h2>
          </div>
          <p className="text-xs text-slate-500 mb-5">{t.coursesDesc}</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {job.courses.map((c) => {
              const status = courseStatus(c.id);
              return (
                <div key={c.id} className="bg-navy-900/80 border border-navy-800/50 rounded-xl p-5 hover:border-navy-700/50 transition-colors">
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <h3 className="text-sm font-semibold">{zhMode ? c.titleZh : c.titleEn}</h3>
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 whitespace-nowrap shrink-0">{zhMode ? c.providerZh : c.providerEn}</span>
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed mb-3">{zhMode ? c.whyZh : c.whyEn}</p>
                  <div className="flex flex-wrap gap-3 text-[10px] text-slate-500 mb-4">
                    <span>{t.courseLevel}: {zhMode ? c.levelZh : c.levelEn}</span>
                    <span>{t.courseDuration}: {zhMode ? c.durationZh : c.durationEn}</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {c.traitKeys.slice(0, 3).map((k) => (
                      <span key={k} className="text-[10px] px-2 py-1 rounded-md bg-navy-850/70 text-slate-400 border border-navy-700/60">{zhMode ? (TRAIT_LABELS[k]?.zh || k) : (TRAIT_LABELS[k]?.en || k)}</span>
                    ))}
                  </div>
                  <div className="flex gap-2">
                    {(["saved", "in-progress", "done"] as CourseStatus[]).map((s) => (
                      <button
                        key={s}
                        onClick={() => setStatus(c.id, s)}
                        className={
                          "text-[10px] px-3 py-1.5 rounded-lg border font-medium transition-colors " +
                          (status === s
                            ? s === "done" ? "text-emerald-400 border-emerald-500/30 bg-emerald-500/10"
                              : s === "in-progress" ? "text-amber-400 border-amber-500/30 bg-amber-500/10"
                              : "text-slate-300 border-indigo-500/30 bg-indigo-500/10"
                            : "text-slate-500 border-slate-700 hover:text-slate-300 hover:border-slate-600")
                        }
                      >
                        {s === "saved" ? t.save : s === "in-progress" ? t.learning : t.doneLabel}
                      </button>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-1">
              <Users className="w-4 h-4 text-pink-400" />
              <h2 className="text-sm font-semibold">{t.storiesTitle}</h2>
            </div>
            <p className="text-xs text-slate-500 mb-5">{t.storiesDesc}</p>
            <div className="space-y-4">
              {stories.map((s) => (
                <article key={s.id} className="bg-navy-900/80 border border-navy-800/50 rounded-xl p-5">
                  <div className="flex items-center justify-between gap-3 mb-2">
                    <h3 className="text-sm font-semibold">{zhMode ? s.title : (s.titleEn || s.title)}</h3>
                    {s.isSample && <span className="text-[10px] px-2 py-0.5 rounded-full bg-pink-500/10 text-pink-400 border border-pink-500/20 whitespace-nowrap">{t.sampleTag}</span>}
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed mb-3">{zhMode ? s.content : (s.contentEn || s.content)}</p>
                  <div className="flex flex-wrap items-center gap-2">
                    {(zhMode ? s.tags : (s.tagsEn || s.tags)).split(/[,，]/).filter(Boolean).map((tag) => (
                      <span key={tag} className="text-[10px] px-2 py-0.5 rounded-full bg-navy-850/70 text-slate-500 border border-navy-700/60">{tag.trim()}</span>
                    ))}
                    <span className="text-[10px] text-slate-600 ml-auto">{s.author} · {new Date(s.createdAt).toLocaleDateString(zhMode ? "zh-CN" : "en-US")}</span>
                    {!s.isSample && (
                      <button onClick={() => reportStory(s.id)} className="inline-flex items-center gap-1 text-[10px] text-slate-600 hover:text-red-400 transition-colors">
                        <Flag className="w-3 h-3" />{t.report}
                      </button>
                    )}
                  </div>
                </article>
              ))}
            </div>
            {reportedMsg && <p className="text-[10px] text-slate-400 mt-3">{reportedMsg}</p>}
          </div>

          <div className="bg-navy-900/80 border border-navy-800/50 rounded-xl p-5 h-fit">
            <div className="flex items-center gap-2 mb-3">
              <PenLine className="w-4 h-4 text-cyan-400" />
              <h2 className="text-sm font-semibold">{t.storyFormTitle}</h2>
            </div>
            <label className="block text-[10px] text-slate-500 mb-1">{t.storyTitleLabel}</label>
            <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder={t.storyTitlePlaceholder} className="w-full px-3 py-2 mb-3 rounded-lg bg-navy-950 border border-slate-700 text-white placeholder:text-slate-600 text-xs focus:outline-none focus:border-cyan-500 transition-colors" />
            <label className="block text-[10px] text-slate-500 mb-1">{t.storyTitleEnLabel}</label>
            <input value={titleEn} onChange={(e) => setTitleEn(e.target.value)} placeholder={t.storyTitleEnPlaceholder} className="w-full px-3 py-2 mb-3 rounded-lg bg-navy-950 border border-slate-700 text-white placeholder:text-slate-600 text-xs focus:outline-none focus:border-cyan-500 transition-colors" />
            <label className="block text-[10px] text-slate-500 mb-1">{t.storyContentLabel}</label>
            <textarea value={content} onChange={(e) => setContent(e.target.value)} rows={5} placeholder={t.storyContentPlaceholder} className="w-full px-3 py-2 mb-3 rounded-lg bg-navy-950 border border-slate-700 text-white placeholder:text-slate-600 text-xs focus:outline-none focus:border-cyan-500 transition-colors resize-none" />
            <label className="block text-[10px] text-slate-500 mb-1">{t.storyContentEnLabel}</label>
            <textarea value={contentEn} onChange={(e) => setContentEn(e.target.value)} rows={4} placeholder={t.storyContentEnPlaceholder} className="w-full px-3 py-2 mb-3 rounded-lg bg-navy-950 border border-slate-700 text-white placeholder:text-slate-600 text-xs focus:outline-none focus:border-cyan-500 transition-colors resize-none" />
            <label className="block text-[10px] text-slate-500 mb-1">{t.storyTagsLabel}</label>
            <input value={tags} onChange={(e) => setTags(e.target.value)} placeholder={t.storyTagsPlaceholder} className="w-full px-3 py-2 mb-4 rounded-lg bg-navy-950 border border-slate-700 text-white placeholder:text-slate-600 text-xs focus:outline-none focus:border-cyan-500 transition-colors" />
            <label className="block text-[10px] text-slate-500 mb-1">{t.storyTagsEnLabel}</label>
            <input value={tagsEn} onChange={(e) => setTagsEn(e.target.value)} placeholder={t.storyTagsEnPlaceholder} className="w-full px-3 py-2 mb-4 rounded-lg bg-navy-950 border border-slate-700 text-white placeholder:text-slate-600 text-xs focus:outline-none focus:border-cyan-500 transition-colors" />
            <button onClick={submitStory} disabled={submitting} className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-cyan-500 text-white text-xs font-semibold hover:bg-cyan-400 disabled:opacity-50 transition-colors">
              <Send className="w-3.5 h-3.5" />{t.submitStory}
            </button>
            {storyMsg && <p className="text-[10px] text-slate-400 mt-2">{storyMsg}</p>}
          </div>
        </section>

        <section className="mt-8 p-5 rounded-xl border border-navy-800/50 bg-navy-900/50">
          <div className="flex items-center gap-2 mb-2">
            <Sparkles className="w-4 h-4 text-slate-500" />
            <h3 className="text-xs font-semibold text-slate-400">{t.growthNoteTitle}</h3>
          </div>
          <p className="text-xs text-slate-500 leading-relaxed">{t.growthNote}</p>
        </section>
      </main>
    </div>
  );
}
