"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import AppHeader from "@/components/app-header";
import { useI18n, useLang } from "@/lib/i18n";
import { showConfirm } from "@/lib/toast";
import type { CourseRecommendation } from "@/lib/courses";
import { COURSE_TITLE_JA, COURSE_META_JA } from "@/lib/courses-ja";
import { TRAIT_LABELS_JA } from "@/lib/job-fit-ja";
import { TRAIT_LABELS } from "@/lib/job-fit";
import type { JobFitReport } from "@/lib/job-fit";
import { getResilienceGrowth } from "@/lib/resilience-report";
import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  Clock,
  Compass,
  Flame,
  Flag,
  GraduationCap,
  PenLine,
  Plus,
  RotateCcw,
  Send,
  ShieldCheck,
  Sparkles,
  Target,
  TrendingUp,
  Trash2,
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

interface Goal {
  id: string;
  title: string;
  status: "active" | "done";
  targetDate: string | null;
  createdAt: string;
  updatedAt: string;
  completedAt: string | null;
}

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
  openCourse: "进入课程",
  courseLessonCount: "课时 {n}/{total}",
  allCourses: "全部课程",
  certificates: "证书",
  monthlyReport: "月度报告",
  todayLearning: "今日学习",
  todayLearningDesc: "你上一课学到的地方，从这里继续。",
  continueCourse: "继续学习",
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
  storyFormOpen: "分享你的故事",
  storyFormClose: "收起",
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
  coachTitle: "成长教练",
  coachDesc: "根据你的目标、课程进度与连续打卡，生成今天最值得做的一小步。",
  coachFocus: "今日焦点",
  coachStep: "小步行动",
  coachMomentum: "节奏",
  coachGoalEmpty: "先写下一个清晰、可完成的目标。",
  coachGoalActive: "你有 {n} 个进行中的目标，今天先挑最小的一步。",
  coachGoalDone: "目标已全部完成，值得庆祝；再定一个更有挑战的新目标。",
  coachCourseNone: "把推荐课程加入清单，让学习有个起点。",
  coachCourseSaved: "今天开始一门已保存的课程：{title}。",
  coachCourseInProgress: "继续推进「{title}」，今天完成一小节。",
  coachCourseAllDone: "课程已全部完成，选一门新课程保持输入。",
  coachStreakStart: "今天完成一次成长动作，开启连续记录。",
  coachStreakAlive: "已连续 {n} 天，今天再坚持一天。",
  coachStreakStrong: "已连续 {n} 天，保持节奏，也别让目标失焦。",
  goalsTitle: "我的目标",
  goalsDesc: "写下 1-3 个目标，完成一个就标记一个。",
  goalsEmpty: "还没有目标。从一个能在一周内完成的小目标开始。",
  goalTitleLabel: "目标",
  goalTitlePlaceholder: "例如：完成数据分析课程",
  goalTargetLabel: "目标日期（可选）",
  goalAdd: "添加目标",
  goalActive: "进行中",
  goalDone: "已完成",
  goalComplete: "标记完成",
  goalReopen: "重新打开",
  goalDelete: "删除",
  goalDeleteConfirm: "删除这个目标？",
  cancel: "取消",
  goalError: "目标不能为空",
  goalSaved: "目标已添加",
  completedOn: "完成于",
  completionHistoryTitle: "课程完成记录",
  completionHistoryEmpty: "完成第一门课程后，这里会留下时间记录。",
  streakDays: "天",
  coachNote: "建议由你的测评结果、目标、课程进度与连续打卡共同生成，帮助你保持小而稳的节奏。",
  statsStreak: "连续打卡",
  adminLink: "故事审核",
  coachInsight: "优势洞察",
  coachStrengthLabel: "核心优势",
  coachGapLabel: "成长空间",
  coachInsightEmpty: "完成测评后，这里会显示你的优势与成长空间。",
  coachDirection: "下一步方向",
  coachDirectionEmpty: "查看人才档案后，这里会给出第一步行动建议。",
  coachResilienceTitle: "韧性提示",
  askTitle: "问教练",
  askDesc: "用你的真实数据回答，试试问短板、本周计划或精力。",
  askPlaceholder: "例如：我的短板怎么补？",
  askButton: "提问",
  askBusy: "思考中...",
  askHint: "试试问：",
  conversationTitle: "对话记录",
  clearChat: "清空对话",
  clearChatConfirm: "确认清空教练对话？",
  you: "你",
  reviewTitle: "每周复盘",
  reviewDesc: "每周 3 个问题，把经验变成下周的行动。",
  reviewToggle: "开始本周复盘",
  reviewClose: "收起",
  reviewWentWell: "这周做得好的事",
  reviewBlockers: "卡住我的事",
  reviewNextFocus: "下周最重要的一件事",
  reviewSave: "保存复盘",
  reviewSaved: "复盘已保存",
  reviewHistory: "往期复盘",
  reviewDueTitle: "该做周复盘了",
  reviewDueDesc: "上次复盘是 {d}，已经过去 {n} 天。花 3 分钟回顾本周。",
  reviewDueNow: "开始复盘",
  sprintTitle: "7 天成长冲刺",
  sprintDesc: "把韧性、目标、课程与优势差距变成接下来 7 天的小任务。",
  sprintDay: "第 {n} 天",
  sprintTip: "每天完成一项即可，重在稳定而不是强度。",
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
  openCourse: "Open Course",
  courseLessonCount: "Lessons {n}/{total}",
  allCourses: "All Courses",
  certificates: "Certificates",
  monthlyReport: "Monthly Report",
  todayLearning: "Learn Today",
  todayLearningDesc: "Pick up where you left off.",
  continueCourse: "Continue",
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
  storyFormOpen: "Share your story",
  storyFormClose: "Collapse",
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
  coachTitle: "Growth Coach",
  coachDesc: "Daily suggestions built from your goals, course progress, and streak.",
  coachFocus: "Today's Focus",
  coachStep: "Small Step",
  coachMomentum: "Momentum",
  coachGoalEmpty: "Write one clear, achievable goal first.",
  coachGoalActive: "You have {n} active goals; pick the smallest next step today.",
  coachGoalDone: "All goals completed. Celebrate, then set a more challenging goal.",
  coachCourseNone: "Add a recommended course to your list so learning has a starting point.",
  coachCourseSaved: "Start one saved course today: {title}.",
  coachCourseInProgress: "Keep going with {title} - complete one small section today.",
  coachCourseAllDone: "All courses completed. Choose a new one to keep learning.",
  coachStreakStart: "Complete one growth action today to start your streak.",
  coachStreakAlive: "{n} days in a row - keep it going today.",
  coachStreakStrong: "{n} days in a row - keep the rhythm and keep goals in focus.",
  goalsTitle: "My Goals",
  goalsDesc: "Write 1-3 goals and mark each one complete as you finish.",
  goalsEmpty: "No goals yet. Start with one small goal you can finish within a week.",
  goalTitleLabel: "Goal",
  goalTitlePlaceholder: "e.g. Finish the data analysis course",
  goalTargetLabel: "Target date (optional)",
  goalAdd: "Add Goal",
  goalActive: "Active",
  goalDone: "Done",
  goalComplete: "Mark complete",
  goalReopen: "Reopen",
  goalDelete: "Delete",
  goalDeleteConfirm: "Delete this goal?",
  cancel: "Cancel",
  goalError: "Goal cannot be empty",
  goalSaved: "Goal added",
  completedOn: "Completed on",
  completionHistoryTitle: "Course Completion History",
  completionHistoryEmpty: "Completed courses will appear here with dates.",
  streakDays: "days",
  coachNote: "Suggestions combine your assessment results, goals, course progress, and daily activity to keep you moving in small, steady steps.",
  statsStreak: "Streak",
  adminLink: "Moderation",
  coachInsight: "Strength Insight",
  coachStrengthLabel: "Signature Strength",
  coachGapLabel: "Growth Area",
  coachInsightEmpty: "Complete assessments and your strengths and growth areas will appear here.",
  coachDirection: "Next Direction",
  coachDirectionEmpty: "View your talent profile for a first-step action plan.",
  coachResilienceTitle: "Resilience Tip",
  askTitle: "Ask the Coach",
  askDesc: "Answers from your real data. Try gaps, this week, or energy.",
  askPlaceholder: "e.g. How should I improve my gaps?",
  askButton: "Ask",
  askBusy: "Thinking...",
  askHint: "Try asking:",
  conversationTitle: "Conversation",
  clearChat: "Clear chat",
  clearChatConfirm: "Clear the coach conversation?",
  you: "You",
  reviewTitle: "Weekly Review",
  reviewDesc: "Three questions each week to turn experience into next week's actions.",
  reviewToggle: "Start this week's review",
  reviewClose: "Collapse",
  reviewWentWell: "What went well",
  reviewBlockers: "What got in the way",
  reviewNextFocus: "One priority for next week",
  reviewSave: "Save Review",
  reviewSaved: "Review saved",
  reviewHistory: "Past Reviews",
  reviewDueTitle: "Weekly review is due",
  reviewDueDesc: "Last review was {d} ({n} days ago). Take 3 minutes to reflect on the week.",
  reviewDueNow: "Start review",
  sprintTitle: "7-Day Growth Sprint",
  sprintDesc: "Turn resilience, goals, courses, strengths, and gaps into seven small daily tasks.",
  sprintDay: "Day {n}",
  sprintTip: "One small task per day. Consistency beats intensity.",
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
  const { lang } = useLang();
  const zhMode = t === zh;
  const [job, setJob] = useState<(JobFitReport & { courses: CourseRecommendation[] }) | null>(null);
  const [progress, setProgress] = useState<Record<string, CourseStatus>>({});
  const [lessonProgress, setLessonProgress] = useState<Record<string, { completed: number; total: number }>>({});
  const [nextLessons, setNextLessons] = useState<Array<{ courseId: string; lessonId: string; titleEn: string; titleZh: string }>>([]);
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
  const [storyFormOpen, setStoryFormOpen] = useState(false);
  const [goals, setGoals] = useState<Goal[]>([]);
  const [streak, setStreak] = useState(0);
  const [completedAtMap, setCompletedAtMap] = useState<Record<string, string | null>>({});
  const [goalTitle, setGoalTitle] = useState("");
  const [goalTarget, setGoalTarget] = useState("");
  const [goalMsg, setGoalMsg] = useState("");
  const [goalSubmitting, setGoalSubmitting] = useState(false);
  const [moderator, setModerator] = useState(false);
  const [resilienceScores, setResilienceScores] = useState<Record<string, number> | null>(null);
  const [coachQuestion, setCoachQuestion] = useState("");
  const [coachHistory, setCoachHistory] = useState<Array<{ id: string; role: "user" | "assistant"; content: string; createdAt: string }>>([]);
  const [coachSuggestions, setCoachSuggestions] = useState<Array<{ zh: string; en: string; ja: string }>>([]);
  const [coachBusy, setCoachBusy] = useState(false);
  const coachEndRef = useRef<HTMLDivElement>(null);
  const [reviews, setReviews] = useState<Array<{ id: string; weekStart: string; wentWell: string; blockers: string; nextFocus: string; createdAt: string }>>([]);
  const [reviewOpen, setReviewOpen] = useState(false);
  const [reviewWentWell, setReviewWentWell] = useState("");
  const [reviewBlockers, setReviewBlockers] = useState("");
  const [reviewNextFocus, setReviewNextFocus] = useState("");
  const [reviewMsg, setReviewMsg] = useState("");
  const [reviewBusy, setReviewBusy] = useState(false);
  const [now] = useState(() => Date.now());

  function load() {
    Promise.all([
      fetch("/api/report/job-fit").then((r) => (r.ok ? r.json() : null)),
      fetch("/api/growth/progress").then((r) => (r.ok ? r.json() : null)),
      fetch("/api/growth/stories").then((r) => (r.ok ? r.json() : null)),
      fetch("/api/growth/goals").then((r) => (r.ok ? r.json() : null)),
      fetch("/api/me").then((r) => (r.ok ? r.json() : null)),
      fetch("/api/assessment/resilience/latest").then((r) => (r.ok ? r.json() : null)),
      fetch("/api/growth/review").then((r) => (r.ok ? r.json() : null)),
      fetch("/api/growth/coach").then((r) => (r.ok ? r.json() : null)),
    ])
      .then(([jobData, progressData, storiesData, goalsData, meData, resilienceData, reviewData, coachData]) => {
        setJob(jobData);
        const map: Record<string, CourseStatus> = {};
        const completed: Record<string, string | null> = {};
        for (const item of progressData?.progress || []) {
          map[item.courseId] = item.status;
          completed[item.courseId] = item.completedAt || null;
        }
        setProgress(map);
        setLessonProgress(progressData?.lessonProgress || {});
        setNextLessons(progressData?.nextLessons || []);
        setCompletedAtMap(completed);
        setStreak(progressData?.streak || goalsData?.streak || 0);
        setStories(storiesData?.stories || []);
        setGoals(goalsData?.goals || []);
        setModerator(Boolean(meData?.isModerator));
        setResilienceScores(
          resilienceData?.current
            ? {
                growthMindset: resilienceData.current.growthMindset,
                learningAgility: resilienceData.current.learningAgility,
                resilience: resilienceData.current.resilience,
                perseverance: resilienceData.current.perseverance,
              }
            : null
        );
        setReviews(reviewData?.reviews || []);
        setCoachHistory(coachData?.conversation || []);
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

  useEffect(() => {
    coachEndRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [coachHistory]);

  async function setStatus(courseId: string, status: CourseStatus) {
    const res = await fetch("/api/growth/progress", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ courseId, status }),
    });
    if (res.ok) {
      const data = await res.json();
      const map: Record<string, CourseStatus> = {};
      const completed: Record<string, string | null> = {};
      for (const item of data.progress) {
        map[item.courseId] = item.status;
        completed[item.courseId] = item.completedAt || null;
      }
      setProgress(map);
      setLessonProgress(data.lessonProgress || {});
      setNextLessons(data.nextLessons || []);
      setCompletedAtMap(completed);
      setStreak(data.streak || 0);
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
        setStreak(data.streak || streak);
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
    showConfirm({
      message: t.reportConfirm,
      confirmLabel: t.report,
      cancelLabel: t.cancel,
      danger: true,
      onConfirm: async () => {
        const res = await fetch(`/api/growth/stories/${id}/report`, { method: "POST" });
        if (res.ok) {
          setStories((prev) => prev.filter((s) => s.id !== id));
          setReportedMsg(t.reported);
        }
      },
    });
  }

  async function createGoal() {
    if (!goalTitle.trim()) {
      setGoalMsg(t.goalError);
      return;
    }
    setGoalSubmitting(true);
    setGoalMsg("");
    try {
      const res = await fetch("/api/growth/goals", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: goalTitle, targetDate: goalTarget || undefined }),
      });
      if (res.ok) {
        const data = await res.json();
        setGoals([data.goal, ...goals]);
        setStreak(data.streak || streak);
        setGoalTitle("");
        setGoalTarget("");
        setGoalMsg(t.goalSaved);
      } else {
        setGoalMsg(t.goalError);
      }
    } finally {
      setGoalSubmitting(false);
    }
  }

  async function setGoalStatus(id: string, status: "active" | "done") {
    const res = await fetch("/api/growth/goals", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status }),
    });
    if (res.ok) {
      const data = await res.json();
      setGoals((prev) => prev.map((g) => (g.id === id ? data.goal : g)));
      setStreak(data.streak || streak);
    }
  }

  async function removeGoal(id: string) {
    showConfirm({
      message: t.goalDeleteConfirm,
      confirmLabel: t.goalDelete,
      cancelLabel: t.cancel,
      danger: true,
      onConfirm: async () => {
        const res = await fetch("/api/growth/goals", {
          method: "DELETE",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ id }),
        });
        if (res.ok) {
          const data = await res.json();
          setGoals((prev) => prev.filter((g) => g.id !== id));
          setStreak(data.streak || streak);
        }
      },
    });
  }

  async function askCoach(question: string) {
    const q = question.trim();
    if (!q || coachBusy) return;
    setCoachBusy(true);
    try {
      const res = await fetch("/api/growth/coach", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: q, lang: lang === "zh" ? "zh" : lang === "ja" ? "ja" : "en" }),
      });
      if (res.ok) {
        const data = await res.json();
        setCoachSuggestions(data.suggestions || []);
        setCoachHistory(data.conversation || []);
      }
    } finally {
      setCoachBusy(false);
    }
  }

  async function clearCoach() {
    if (coachBusy) return;
    showConfirm({
      title: t.clearChat,
      message: t.clearChatConfirm,
      confirmLabel: t.clearChat,
      cancelLabel: t.cancel,
      danger: true,
      onConfirm: async () => {
        setCoachBusy(true);
        try {
          const res = await fetch("/api/growth/coach", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ clear: true }),
          });
          if (res.ok) {
            setCoachHistory([]);
            setCoachSuggestions([]);
            setCoachQuestion("");
          }
        } finally {
          setCoachBusy(false);
        }
      }
    });
  }

  async function saveReview() {
    if (reviewBusy) return;
    setReviewBusy(true);
    setReviewMsg("");
    try {
      const res = await fetch("/api/growth/review", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          wentWell: reviewWentWell,
          blockers: reviewBlockers,
          nextFocus: reviewNextFocus,
        }),
      });
      if (res.ok) {
        const data = await res.json();
        setReviews(data.reviews || []);
        setReviewWentWell("");
        setReviewBlockers("");
        setReviewNextFocus("");
        setReviewOpen(false);
        setReviewMsg(t.reviewSaved);
      }
    } finally {
      setReviewBusy(false);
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
            <button onClick={() => window.location.reload()} className="mq-primary-btn px-4 py-2">{t.retry}</button>
          </div>
        </div>
      </div>
    );
  }

  const statusCount = (s: CourseStatus) => Object.values(progress).filter((v) => v === s).length;
  const courseStatus = (id: string): CourseStatus => progress[id] || "saved";
  const activeGoals = goals.filter((g) => g.status === "active");
  const doneGoals = goals.filter((g) => g.status === "done");
  const savedCourses = job.courses.filter((c) => courseStatus(c.id) === "saved");
  const inProgressCourse = job.courses.find((c) => courseStatus(c.id) === "in-progress");
  const doneCourses = job.courses.filter((c) => courseStatus(c.id) === "done");
  const lastReview = reviews[0] || null;
  const reviewDays = lastReview && now ? Math.max(0, Math.floor((now - new Date(lastReview.createdAt).getTime()) / 86400000)) : -1;
  const reviewDue = reviewDays < 0 || reviewDays >= 7;
  const nextLessonItem = nextLessons[0] || null;
  const nextLessonCourse = nextLessonItem ? job.courses.find((c) => c.id === nextLessonItem.courseId) : null;
  const focusText = activeGoals.length > 0
    ? t.coachGoalActive.replace("{n}", String(activeGoals.length))
    : doneGoals.length > 0
      ? t.coachGoalDone
      : t.coachGoalEmpty;
  const stepText = inProgressCourse
    ? t.coachCourseInProgress.replace("{title}", lang === "ja" ? (COURSE_TITLE_JA[inProgressCourse.id] || inProgressCourse.titleEn) : zhMode ? inProgressCourse.titleZh : inProgressCourse.titleEn)
    : savedCourses[0]
      ? t.coachCourseSaved.replace("{title}", lang === "ja" ? (COURSE_TITLE_JA[savedCourses[0].id] || savedCourses[0].titleEn) : zhMode ? savedCourses[0].titleZh : savedCourses[0].titleEn)
      : doneCourses.length > 0
        ? t.coachCourseAllDone
        : t.coachCourseNone;
  const momentumText = streak === 0
    ? t.coachStreakStart
    : streak >= 3
      ? t.coachStreakStrong.replace("{n}", String(streak))
      : t.coachStreakAlive.replace("{n}", String(streak));
  const topStrength = job.profileStrengths[0] || null;
  const topGap = job.profileGaps[0] || null;
  const directionText = job.topRole ? (zhMode ? job.topRole.role.directionsZh[0] : job.topRole.role.directionsEn[0]) : "";
  const resilienceGrowth = resilienceScores ? (getResilienceGrowth(resilienceScores, 1)[0] || null) : null;
  const insightText = topStrength || topGap
    ? [
        topStrength ? (zhMode ? `${t.coachStrengthLabel}：${topStrength.labelZh}` : `${t.coachStrengthLabel}: ${topStrength.labelEn}`) : null,
        topGap ? (zhMode ? `${t.coachGapLabel}：${topGap.labelZh}` : `${t.coachGapLabel}: ${topGap.labelEn}`) : null,
      ].filter(Boolean).join(" · ")
    : t.coachInsightEmpty;
  const sprintTasks = [
    resilienceGrowth ? (zhMode ? resilienceGrowth.actionsZh[0] : resilienceGrowth.actionsEn[0]) : (zhMode ? "完成一次 25 分钟专注练习" : "Complete one 25-minute focused practice block."),
    activeGoals[0] ? (zhMode ? `为「${activeGoals[0].title}」设定本周唯一里程碑` : `Set the one milestone for "${activeGoals[0].title}" this week`) : (zhMode ? "写下本周一个能在一周内完成的小目标" : "Write one small goal you can finish within a week."),
    inProgressCourse ? (lang === "ja" ? `「${COURSE_TITLE_JA[inProgressCourse.id] || inProgressCourse.titleEn}」の1セクションを完了` : zhMode ? `完成「${inProgressCourse.titleZh}」的一小节` : `Finish one section of ${inProgressCourse.titleEn}`) : savedCourses[0] ? (lang === "ja" ? `「${COURSE_TITLE_JA[savedCourses[0].id] || savedCourses[0].titleEn}」の最初のセクションを開始` : zhMode ? `开始「${savedCourses[0].titleZh}」第一小节` : `Start the first section of ${savedCourses[0].titleEn}`) : (zhMode ? "从推荐课程中保存一门，并完成第一小节" : "Save a recommended course and finish its first section."),
    topStrength ? (zhMode ? `用「${topStrength.labelZh}」处理本周最重要的一件事` : `Use ${topStrength.labelEn} for one important task this week`) : (zhMode ? "完成一门测评，补全你的档案" : "Complete one assessment to fill in your profile."),
    topGap ? (zhMode ? `针对「${topGap.labelZh}」做 20 分钟刻意练习` : `Do 20 minutes of deliberate practice on ${topGap.labelEn}`) : (zhMode ? "选一个弱项做 20 分钟刻意练习" : "Pick one weaker area and practice it for 20 minutes."),
    zhMode ? "写下本周进展与卡点，更新成长记录" : "Write down this week's progress and blockers, then update your growth log.",
    zhMode ? "安排恢复时间，并为下周设定一个优先目标" : "Plan recovery and set one priority goal for next week.",
  ];

  return (
    <div className="min-h-screen bg-navy-950 text-white">
      <AppHeader showUser backTo="/dashboard" backLabel={t.back} />
      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-10 animate-fade-in">
        <div className="flex items-center gap-2 mb-2">
          <div className="w-8 h-8 rounded-lg bg-emerald-500/15 text-emerald-400 flex items-center justify-center"><TrendingUp className="w-4 h-4" /></div>
          <h1 className="text-[26px] font-semibold tracking-tight leading-tight">{t.title}</h1>
        </div>
        <p className="text-sm text-slate-400 mt-1 mb-10 leading-relaxed">{t.subtitle}</p>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-400 mb-10">
          <span className="inline-flex items-center gap-1.5"><Flame className="w-3.5 h-3.5 text-orange-400" /><span className="text-slate-200 font-semibold">{streak}{t.streakDays}</span>{t.statsStreak}</span>
          <span className="inline-flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /><span className="text-slate-200 font-semibold">{job.completion}/6</span>{t.statsAssessments}</span>
          <span className="inline-flex items-center gap-1.5"><Clock className="w-3.5 h-3.5 text-amber-400" /><span className="text-slate-200 font-semibold">{statusCount("in-progress")}</span>{t.statsLearning}</span>
          <span className="inline-flex items-center gap-1.5"><GraduationCap className="w-3.5 h-3.5 text-cyan-400" /><span className="text-slate-200 font-semibold">{statusCount("done")}</span>{t.statsDone}</span>
          <span className="inline-flex items-center gap-1.5"><Users className="w-3.5 h-3.5 text-pink-400" /><span className="text-slate-200 font-semibold">{stories.length}</span>{t.statsStories}</span>
        </div>

        {nextLessonItem && (
          <section className="mb-6 rounded-xl border border-indigo-500/25 bg-indigo-500/10 p-5">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="min-w-0">
                <p className="text-[10px] text-indigo-400 mb-1">{t.todayLearning}</p>
                <p className="text-sm font-semibold text-slate-100 break-words">{nextLessonCourse ? (lang === "ja" ? (COURSE_TITLE_JA[nextLessonCourse.id] || nextLessonCourse.titleEn) : zhMode ? nextLessonCourse.titleZh : nextLessonCourse.titleEn) : ""}</p>
                <p className="text-xs text-slate-400 mt-1 break-words">{zhMode ? nextLessonItem.titleZh : nextLessonItem.titleEn}</p>
                <p className="text-[10px] text-slate-500 mt-1">{t.todayLearningDesc}</p>
              </div>
              <Link href={`/growth/courses/${nextLessonItem.courseId}`} className="mq-primary-btn px-4 py-2">
                {t.continueCourse}<ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </section>
        )}

        <section className="mq-surface rounded-xl p-6 mb-8">
          <div className="flex items-center gap-2 mb-1">
            <Sparkles className="w-4 h-4 text-indigo-400" />
            <h2 className="text-sm font-semibold">{t.coachTitle}</h2>
            <span className="ml-auto text-[10px] px-2 py-0.5 rounded-full bg-orange-500/10 text-orange-400 border border-orange-500/20 whitespace-nowrap">{streak}{t.streakDays}</span>
          </div>
          <p className="text-xs text-slate-500 mb-4">{t.coachDesc}</p>
          <ul className="space-y-3">
            <li className="flex items-start gap-3 text-xs">
              <span className="w-20 shrink-0 text-slate-500">{t.coachFocus}</span>
              <p className="text-slate-300 leading-relaxed">{focusText}</p>
            </li>
            <li className="flex items-start gap-3 text-xs">
              <span className="w-20 shrink-0 text-slate-500">{t.coachStep}</span>
              <p className="text-slate-300 leading-relaxed">{stepText}</p>
            </li>
            <li className="flex items-start gap-3 text-xs">
              <span className="w-20 shrink-0 text-slate-500">{t.coachInsight}</span>
              <p className="text-slate-300 leading-relaxed">{insightText}</p>
            </li>
            <li className="flex items-start gap-3 text-xs">
              <span className="w-20 shrink-0 text-slate-500">{t.coachMomentum}</span>
              <p className="text-slate-300 leading-relaxed">{momentumText}</p>
            </li>
            {resilienceGrowth && (
              <li className="flex items-start gap-3 text-xs">
                <span className="w-20 shrink-0 text-slate-500">{t.coachResilienceTitle}</span>
                <p className="text-slate-300 leading-relaxed">{zhMode ? resilienceGrowth.titleZh : resilienceGrowth.titleEn}：{(zhMode ? resilienceGrowth.actionsZh : resilienceGrowth.actionsEn)[0]}</p>
              </li>
            )}
          </ul>
          <Link href="/report/talent" className="mt-4 inline-flex items-center gap-1.5 text-xs text-cyan-400 hover:text-cyan-300 transition-colors">
            <Compass className="w-3.5 h-3.5" />{t.coachDirection}：{directionText || t.coachDirectionEmpty}
          </Link>
        </section>

        <section className="mq-surface rounded-xl p-6 mb-8">
          <div className="flex items-center gap-2 mb-1">
            <Sparkles className="w-4 h-4 text-indigo-400" />
            <h2 className="text-sm font-semibold">{t.askTitle}</h2>
            {coachHistory.length > 0 && (
              <button onClick={clearCoach} disabled={coachBusy} className="ml-auto inline-flex items-center gap-1.5 text-[10px] px-2.5 py-1.5 rounded-md bg-slate-500/10 text-slate-400 border border-slate-500/20 hover:bg-slate-500/20 disabled:opacity-40 transition-colors">
                <RotateCcw className="w-3 h-3" />{t.clearChat}
              </button>
            )}
          </div>
          <p className="text-xs text-slate-500 mb-4">{t.askDesc}</p>
          <div className="flex flex-wrap gap-2">
            <input
              value={coachQuestion}
              onChange={(e) => setCoachQuestion(e.target.value)}
              onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); askCoach(coachQuestion); } }}
              placeholder={t.askPlaceholder}
              className="mq-input flex-1 min-w-[220px]"
            />
            <button onClick={() => askCoach(coachQuestion)} disabled={coachBusy || !coachQuestion.trim()} className="mq-primary-btn px-4 py-2 disabled:opacity-50">
              {coachBusy ? t.askBusy : t.askButton}
            </button>
          </div>
          {coachHistory.length > 0 && (
            <div className="mt-4">
              <p className="text-[10px] text-slate-500 mb-2">{t.conversationTitle}</p>
              <div className="space-y-2 max-h-80 overflow-y-auto pr-1">
                {coachHistory.map((m) => (
                  <div key={m.id} className={"rounded-xl border p-3 " + (m.role === "user" ? "border-white/10 bg-white/[0.03]" : "border-indigo-500/20 bg-indigo-500/5")}>
                    <p className={"text-[10px] mb-1.5 " + (m.role === "user" ? "text-slate-500" : "text-indigo-400")}>{m.role === "user" ? t.you : t.coachTitle}</p>
                    <p className="text-xs text-slate-300 leading-relaxed break-words whitespace-pre-wrap">{m.content}</p>
                  </div>
                ))}
                <div ref={coachEndRef} />
              </div>
            </div>
          )}
          {coachSuggestions.length > 0 && (
            <div className="mt-4">
              <p className="text-[10px] text-slate-500 mb-2">{t.askHint}</p>
              <div className="flex flex-wrap gap-2">
                {coachSuggestions.map((s) => {
                  const label = lang === "ja" ? s.ja : zhMode ? s.zh : s.en;
                  return (
                    <button key={label} onClick={() => { setCoachQuestion(label); askCoach(label); }} className="text-[10px] px-2.5 py-1.5 rounded-md bg-navy-950/70 text-slate-400 border border-navy-700/60 hover:text-indigo-300 hover:border-indigo-500/40 transition-colors">
                      {label}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </section>

        {reviewDue && (
          <section className="mb-6 rounded-xl border border-emerald-500/25 bg-emerald-500/10 p-5">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="text-sm font-semibold text-emerald-400 mb-1">{t.reviewDueTitle}</h2>
                <p className="text-xs text-slate-400">{lastReview ? t.reviewDueDesc.replace("{d}", new Date(lastReview.createdAt).toLocaleDateString(zhMode ? "zh-CN" : "en-US")).replace("{n}", String(reviewDays)) : t.reviewDesc}</p>
              </div>
              <button onClick={() => setReviewOpen(true)} className="mq-green-btn px-4 py-2">
                {t.reviewDueNow}
              </button>
            </div>
          </section>
        )}

        <section className="bg-navy-900/80 border border-emerald-500/20 rounded-xl p-6 mb-8">
          <div className="flex items-center gap-2 mb-1">
            <CalendarDays className="w-4 h-4 text-emerald-400" />
            <h2 className="text-sm font-semibold">{t.reviewTitle}</h2>
            <button onClick={() => setReviewOpen((v) => !v)} className="ml-auto inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-md bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 hover:bg-emerald-500/20 transition-colors">
              {reviewOpen ? t.reviewClose : t.reviewToggle}
            </button>
          </div>
          <p className="text-xs text-slate-500 mb-5">{t.reviewDesc}</p>
          {reviewOpen && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-4">
              <label className="block">
                <span className="block text-xs text-slate-400 mb-1.5">{t.reviewWentWell}</span>
                <textarea value={reviewWentWell} onChange={(e) => setReviewWentWell(e.target.value)} rows={4} className="w-full px-3 py-2 rounded-lg bg-navy-950 border border-slate-700 text-white placeholder:text-slate-600 text-sm focus:outline-none focus:border-emerald-500 transition-colors resize-none" />
              </label>
              <label className="block">
                <span className="block text-xs text-slate-400 mb-1.5">{t.reviewBlockers}</span>
                <textarea value={reviewBlockers} onChange={(e) => setReviewBlockers(e.target.value)} rows={4} className="w-full px-3 py-2 rounded-lg bg-navy-950 border border-slate-700 text-white placeholder:text-slate-600 text-sm focus:outline-none focus:border-emerald-500 transition-colors resize-none" />
              </label>
              <label className="block">
                <span className="block text-xs text-slate-400 mb-1.5">{t.reviewNextFocus}</span>
                <textarea value={reviewNextFocus} onChange={(e) => setReviewNextFocus(e.target.value)} rows={4} className="w-full px-3 py-2 rounded-lg bg-navy-950 border border-slate-700 text-white placeholder:text-slate-600 text-sm focus:outline-none focus:border-emerald-500 transition-colors resize-none" />
              </label>
            </div>
          )}
          {reviewOpen && (
            <button onClick={saveReview} disabled={reviewBusy} className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-lg bg-emerald-500 text-white text-sm font-semibold hover:bg-emerald-400 disabled:opacity-50 transition-colors">
              <CheckCircle2 className="w-4 h-4" />{t.reviewSave}
            </button>
          )}
          {reviewMsg && <p className="text-xs text-emerald-400 mt-3">{reviewMsg}</p>}
          {reviews.length > 0 && (
            <details className="mt-5">
              <summary className="cursor-pointer text-xs text-slate-400 hover:text-slate-200 transition-colors">{t.reviewHistory} ({reviews.length})</summary>
              <div className="mt-3 space-y-3">
                {reviews.map((r) => (
                  <div key={r.id} className="rounded-xl border border-navy-800/50 bg-navy-950/50 p-4 text-xs text-slate-300 space-y-1">
                    <p className="text-[10px] text-slate-500">{r.weekStart}</p>
                    {r.wentWell && <p><span className="text-emerald-400">{t.reviewWentWell}: </span>{r.wentWell}</p>}
                    {r.blockers && <p><span className="text-amber-400">{t.reviewBlockers}: </span>{r.blockers}</p>}
                    {r.nextFocus && <p><span className="text-cyan-400">{t.reviewNextFocus}: </span>{r.nextFocus}</p>}
                  </div>
                ))}
              </div>
            </details>
          )}
        </section>

        <section className="bg-navy-900/80 border border-cyan-500/20 rounded-xl p-6 mb-8">
          <div className="flex items-center gap-2 mb-1">
            <CalendarDays className="w-4 h-4 text-cyan-400" />
            <h2 className="text-sm font-semibold">{t.sprintTitle}</h2>
          </div>
          <p className="text-xs text-slate-500 mb-5">{t.sprintDesc}</p>
          <ol className="space-y-1.5">
            {sprintTasks.map((task, i) => (
              <li key={i} className="flex items-baseline gap-3 text-xs">
                <span className="w-7 shrink-0 text-cyan-400 font-mono">{i + 1}</span>
                <p className="text-slate-300 leading-relaxed">{t.sprintDay.replace("{n}", String(i + 1))} · {task}</p>
              </li>
            ))}
          </ol>
          <p className="text-[10px] text-slate-600 mt-4">{t.sprintTip}</p>
        </section>

        <section className="mb-8">
          <div className="flex items-center gap-2 mb-1">
            <Target className="w-4 h-4 text-emerald-400" />
            <h2 className="text-sm font-semibold">{t.goalsTitle}</h2>
            {activeGoals.length > 0 && <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 whitespace-nowrap">{t.goalActive} {activeGoals.length}</span>}
          </div>
          <p className="text-xs text-slate-500 mb-5">{t.goalsDesc}</p>
          <form onSubmit={(e) => { e.preventDefault(); createGoal(); }} className="flex flex-wrap items-center gap-2 mb-5">
            <input value={goalTitle} onChange={(e) => setGoalTitle(e.target.value)} placeholder={t.goalTitlePlaceholder} aria-label={t.goalTitlePlaceholder} maxLength={120} className="flex-1 min-w-[200px] px-3 py-2 rounded-lg bg-navy-950 border border-slate-700 text-white placeholder:text-slate-600 text-xs focus:outline-none focus:border-emerald-500 transition-colors" />
            <input type="date" value={goalTarget} onChange={(e) => setGoalTarget(e.target.value)} aria-label={t.goalTargetLabel} className="px-3 py-2 rounded-lg bg-navy-950 border border-slate-700 text-white text-xs focus:outline-none focus:border-emerald-500 transition-colors [color-scheme:dark]" />
            <button type="submit" disabled={goalSubmitting} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-emerald-500 text-white text-xs font-semibold hover:bg-emerald-400 disabled:opacity-50 transition-colors">
              <Plus className="w-3.5 h-3.5" />{t.goalAdd}
            </button>
            {goalMsg && <p className="w-full text-[10px] text-slate-400">{goalMsg}</p>}
          </form>
          <div className="space-y-3">
            {goals.length === 0 ? (
              <div className="rounded-xl border border-dashed border-navy-700/60 bg-navy-900/40 p-5 text-center">
                <p className="text-xs text-slate-500">{t.goalsEmpty}</p>
              </div>
            ) : goals.map((g) => {
              const isDone = g.status === "done";
              return (
                <div key={g.id} className={"flex items-start justify-between gap-3 p-3 rounded-xl border transition-colors " + (isDone ? "border-emerald-500/20 bg-emerald-500/5" : "border-navy-800/50 bg-navy-900/80")}>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <p className={"text-sm font-medium break-words " + (isDone ? "text-slate-500 line-through" : "text-slate-200")}>{g.title}</p>
                      <span className={"text-[10px] px-2 py-0.5 rounded-full border " + (isDone ? "text-emerald-400 border-emerald-500/25 bg-emerald-500/10" : "text-amber-400 border-amber-500/25 bg-amber-500/10")}>{isDone ? t.goalDone : t.goalActive}</span>
                    </div>
                    <div className="flex flex-wrap gap-2 text-[10px] text-slate-500">
                      {g.targetDate && <span className="inline-flex items-center gap-1"><CalendarDays className="w-3 h-3" />{g.targetDate}</span>}
                      {g.completedAt && <span className="inline-flex items-center gap-1"><CheckCircle2 className="w-3 h-3 text-emerald-400" />{t.completedOn} {new Date(g.completedAt).toLocaleDateString(zhMode ? "zh-CN" : "en-US")}</span>}
                    </div>
                  </div>
                  <div className="flex gap-1.5 shrink-0">
                    <button onClick={() => setGoalStatus(g.id, isDone ? "active" : "done")} title={isDone ? t.goalReopen : t.goalComplete} className="w-8 h-8 inline-flex items-center justify-center rounded-lg border border-navy-700/60 text-slate-400 hover:text-emerald-400 hover:border-emerald-500/40 transition-colors">
                      {isDone ? <RotateCcw className="w-3.5 h-3.5" /> : <CheckCircle2 className="w-3.5 h-3.5" />}
                    </button>
                    <button onClick={() => removeGoal(g.id)} title={t.goalDelete} className="w-8 h-8 inline-flex items-center justify-center rounded-lg border border-navy-700/60 text-slate-500 hover:text-red-400 hover:border-red-500/40 transition-colors">
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section className="mb-8">
          <div className="flex items-center gap-2 mb-1">
            <BookOpen className="w-4 h-4 text-amber-400" />
            <h2 className="text-sm font-semibold">{t.coursesTitle}</h2>
            <div className="ml-auto flex items-center gap-2">
              <Link href="/growth/report" className="inline-flex items-center gap-1 text-[10px] px-2.5 py-1 rounded-md bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 hover:bg-indigo-500/20 transition-colors"><TrendingUp className="w-3 h-3" />{t.monthlyReport}</Link>
              <Link href="/growth/certificates" className="inline-flex items-center gap-1 text-[10px] px-2.5 py-1 rounded-md bg-amber-500/10 text-amber-400 border border-amber-500/20 hover:bg-amber-500/20 transition-colors">{t.certificates}</Link>
              <Link href="/growth/courses" className="inline-flex items-center gap-1 text-[10px] px-2.5 py-1 rounded-md bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 hover:bg-indigo-500/20 transition-colors">{t.allCourses}<ArrowRight className="w-3 h-3" /></Link>
            </div>
          </div>
          <p className="text-xs text-slate-500 mb-5">{t.coursesDesc}</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {job.courses.map((c) => {
              const status = courseStatus(c.id);
              const completedAt = completedAtMap[c.id];
              return (
                <div key={c.id} className="bg-navy-900/80 border border-navy-800/50 rounded-xl p-5 hover:border-navy-700/50 transition-colors">
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <h3 className="text-sm font-semibold">{lang === "ja" ? (COURSE_TITLE_JA[c.id] || c.titleEn) : zhMode ? c.titleZh : c.titleEn}</h3>
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 whitespace-nowrap shrink-0">{lang === "ja" ? (COURSE_META_JA[c.id]?.providerJa || c.providerEn) : zhMode ? c.providerZh : c.providerEn}</span>
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed mb-3">{lang === "ja" ? (COURSE_META_JA[c.id]?.whyJa || c.whyEn) : zhMode ? c.whyZh : c.whyEn}</p>
                  <div className="flex flex-wrap gap-3 text-[10px] text-slate-500 mb-4">
                    <span>{t.courseLevel}: {lang === "ja" ? (COURSE_META_JA[c.id]?.levelJa || c.levelEn) : zhMode ? c.levelZh : c.levelEn}</span>
                    <span>{t.courseDuration}: {lang === "ja" ? (COURSE_META_JA[c.id]?.durationJa || c.durationEn) : zhMode ? c.durationZh : c.durationEn}</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {c.traitKeys.slice(0, 3).map((k) => (
                      <span key={k} className="text-[10px] px-2 py-1 rounded-md bg-navy-850/70 text-slate-400 border border-navy-700/60">{lang === "ja" ? (TRAIT_LABELS_JA[k] || k) : zhMode ? (TRAIT_LABELS[k]?.zh || k) : (TRAIT_LABELS[k]?.en || k)}</span>
                    ))}
                  </div>
                  {status === "done" && completedAt && (
                    <p className="text-[10px] text-emerald-400 flex items-center gap-1 mb-4">
                      <CheckCircle2 className="w-3 h-3" />{t.completedOn} {new Date(completedAt).toLocaleDateString(zhMode ? "zh-CN" : "en-US")}
                    </p>
                  )}
                  {lessonProgress[c.id]?.total > 0 && (
                    <p className="text-[10px] text-slate-500 mb-2">{t.courseLessonCount.replace("{n}", String(lessonProgress[c.id]?.completed || 0)).replace("{total}", String(lessonProgress[c.id]?.total || 0))}</p>
                  )}
                  <Link href={`/growth/courses/${c.id}`} className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 hover:bg-indigo-500/20 transition-colors mb-3">
                    {t.openCourse}<ArrowRight className="w-3 h-3" />
                  </Link>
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
              {moderator && (
                <Link href="/admin/stories" className="ml-auto inline-flex items-center gap-1.5 text-[10px] px-2.5 py-1 rounded-md bg-amber-500/10 text-amber-400 border border-amber-500/20 hover:bg-amber-500/20 transition-colors">
                  <ShieldCheck className="w-3 h-3" />{t.adminLink}
                </Link>
              )}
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
            <button onClick={() => setStoryFormOpen((v) => !v)} className="w-full flex items-center gap-2 mb-3 text-left">
              <PenLine className="w-4 h-4 text-cyan-400" />
              <h2 className="text-sm font-semibold">{t.storyFormTitle}</h2>
              <span className="ml-auto text-[10px] px-2 py-0.5 rounded-md bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">{storyFormOpen ? t.storyFormClose : t.storyFormOpen}</span>
            </button>
            {storyFormOpen && (
              <>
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
              </>
            )}
          </div>
        </section>

        <section className="mt-8 p-5 rounded-xl border border-navy-800/50 bg-navy-900/50">
          <div className="flex items-center gap-2 mb-2">
            <Sparkles className="w-4 h-4 text-slate-500" />
            <h3 className="text-xs font-semibold text-slate-400">{t.growthNoteTitle}</h3>
          </div>
          <p className="text-xs text-slate-500 leading-relaxed">{t.growthNote}</p>
          <p className="text-xs text-slate-600 leading-relaxed mt-2">{t.coachNote}</p>
        </section>
      </main>
    </div>
  );
}
