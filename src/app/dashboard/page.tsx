"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import AppHeader from "@/components/app-header";
import Onboarding from "@/components/onboarding";
import PwaInstallButton from "@/components/pwa-install-button";
import RemindersPanel from "@/components/reminders-panel";
import ProactiveCoachPanel from "@/components/proactive-coach-panel";
import { useI18n, useLang } from "@/lib/i18n";
import { funTypeLabel } from "@/lib/fun-labels";
import { FUN_FACTS } from "@/lib/badges";
import {
  ArrowRight,
  Brain,
  Briefcase,
  CalendarDays,
  CheckCircle2,
  Compass,
  Crown,
  Focus,
  FolderKanban,
  Footprints,
  Gauge,
  GraduationCap,
  HandHeart,
  Heart,
  HeartHandshake,
  PenLine,
  Ruler,
  ShieldCheck,
  Sparkles,
  Sunrise,
  Target,
  TrendingUp,
  UserRound,
  Users,
  Zap,
} from "lucide-react";

interface AssessmentRow {
  key: string;
  labelEn: string;
  labelZh: string;
  labelJa: string;
  done: boolean;
  score: number;
  href: string;
}

interface OverviewData {
  user: { name: string; email: string; plan: "free" | "pro"; isTrial?: boolean; trialEndsAt?: string | null; stripeStatus?: string | null };
  goal: { roleKey: string; nameEn: string; nameZh: string; fitScore: number | null; coverage: number } | null;
  badges: {
    badges: Array<{ key: string; labelEn: string; labelZh: string; labelJa: string; icon: string; earned: boolean }>;
    main: { key: string; labelEn: string; labelZh: string; labelJa: string; icon: string; earned: boolean } | null;
  };
  normsOptIn: boolean;
  normsContributors: number;
  completion: { sixDone: number; mbtiDone: boolean };
  overallScore: number | null;
  assessments: AssessmentRow[];
  mbti: { type: string } | null;
  resilience: { done: boolean; growthMindset: number; learningAgility: number; resilience: number; perseverance: number };
  lifestyle: { done: boolean; energyIndex: number; sleepScore: number; activityScore: number; recoveryScore: number; loadScore: number };
  financial: { done: boolean; financialHealthIndex: number; bufferScore: number; cashflowScore: number; protectionScore: number; progressScore: number };
  cognitiveLab: { done: boolean; overallScore: number };
  nBack: { done: boolean; score: number };
  processingSpeed: { done: boolean; score: number };
  taskSwitching: { done: boolean; score: number };
  decision: { done: boolean; decisionIndex: number; accuracy: number; calibrationScore: number; timePreferenceScore: number };
  sjt: { done: boolean; overallScore: number };
  criticalThinking: { done: boolean; overallScore: number };
  disc: { done: boolean; dominant: string; d: number; i: number; s: number; c: number; balance: number };
  wellbeing: { done: boolean; wellbeingIndex: number; stressScore: number; satisfactionScore: number; meaningScore: number; emotionalBalance: number };
  interpersonal: { done: boolean; empathyBalance: number; dominantStyle: string; styleBalance: number };
  chronotype: { done: boolean; score: number; type: string };
  brainDominance: { done: boolean; leftScore: number; rightScore: number; type: string };
  learningStyle: { done: boolean; visualScore: number; auditoryScore: number; kinestheticScore: number; type: string };
  talent: Array<{ key: string; nameEn: string; nameZh: string; fitScore: number }>;
  growth: { inProgress: number; done: number; saved: number };
  today: {
    streak: number;
    reviewDue: boolean;
    reviewDaysAgo: number;
    nextLesson: { courseId: string; courseTitleEn: string; courseTitleZh: string; lessonTitleEn: string; lessonTitleZh: string } | null;
    nextAssessment: { key: string; labelEn: string; labelZh: string; labelJa: string } | null;
    allCoreDone: boolean;
  };
  shareActive: boolean;
}

const zh = {
  loadError: "无法加载你的档案",
  retry: "重试",
  greeting: "欢迎回来，{name}",
  goalTitle: "目标旅程",
  goalSub: "围绕「{role}」组织你的测评、证据与下一步",
  goalFit: "当前匹配度",
  goalCoverage: "证据覆盖",
  goalCta: "换一个目标",
  chooseGoal: "选择职业目标",
  chooseGoalDesc: "选一个目标后，Dashboard 会围绕它组织测评、作品集和成长计划。",
  chooseGoalCta: "开始选择",
  badgeTitle: "能力称号",
  normsContributorLabel: "常模贡献者",
  brainFactTitle: "今日认知彩蛋",
  brainFactDesc: "每天一条关于大脑的小知识，换一种方式认识自己。",
  brainFactChallenge: "来一次 1 分钟挑战：重测 N-Back，看看能不能更高分。",
  brainFactChallengeLocked: "完成一个客观任务后，这里会解锁每日再挑战。",
  brainFactChallengeCta: "去挑战",
  trialProgressTitle: "你的 Pro 试用",
  trialProgressDesc: "还剩 {n} 天。你已经完成 {core}/6 项核心测评、{courses} 门课程，连续成长 {streak} 天。",
  trialProgressCta: "看看 Pro 能继续追踪什么",
  moreToolsTitle: "更多今日工具",
  moreToolsHint: "每日五项、提醒与邀请",
  freePlan: "免费方案",
  proPlan: "PRO",
  trialBadge: "试用中",
  trialDays: "剩 {n} 天",
  subscribed: "订阅中",
  nextTitle: "下一步",
  nextDesc: "按你的进度安排，先完成这一件事。",
  todayTitle: "今日任务",
  todayDesc: "今天完成一件小事，保持成长节奏。",
  todayAssessment: "完成测评「{label}」",
  todayLesson: "继续课程「{course}」· {lesson}",
  todayReview: "该做周复盘了",
  todayStreakStart: "完成一次成长动作，开启连续记录",
  todayStreak: "已连续 {n} 天，今天再坚持一天",
  dailyResetTitle: "每日五项",
  dailyResetDesc: "来自积极心理学的小练习，每天完成 5 个微型动作，保持成长节奏。",
  dailyResetProgress: "今日 {n}/5",
  dailyResetDone: "今日五项已完成，成长记录已更新。",
  dailyGratitude: "写下 3 件值得感谢的事",
  dailyJournal: "写一行今日反思",
  dailyKindness: "为一个人做一件小事",
  dailyMove: "活动 20 分钟",
  dailyFocus: "专注练习 10 分钟",
  inviteTitle: "邀请朋友",
  inviteDesc: "朋友通过你的链接注册后，你们双方都能获得 7 天 Pro 试用。",
  inviteCopy: "复制链接",
  inviteCopied: "已复制",
  inviteCount: "已邀请 {n} 人",
  journey: "主线测评",
  of: "/",
  start: "开始",
  view: "查看",
  nextMissing: "完成「{label}」",
  nextResilience: "补充成长韧性档案",
  nextLifestyle: "补充精力与生活方式档案",
  nextFinancial: "补充财务健康档案",
  financialName: "财务健康",
  nextMbti: "了解你的偏好类型",
  nextIntegrated: "查看综合报告",
  nextGrowth: "去成长页制定计划",
  overviewTitle: "能力速览",
  statOverall: "综合画像",
  statStreak: "连续成长",
  statCore: "主线完成",
  statModules: "补充档案",
  overviewNote: "六大主线加上补充档案，点击即可进入对应报告。",
  viewCore: "推荐路径",
  viewAll: "全部测评",
  mainTitle: "六大主线",
  extraTitle: "补充档案",
  mbtiName: "MBTI 偏好",
  resilienceName: "成长韧性",
  lifestyleName: "精力与生活方式",
  decisionName: "决策校准",
  sjtName: "工作情境判断",
  criticalThinkingName: "批判性思维",
  discName: "工作风格",
  wellbeingName: "压力与生活质量",
  interpersonalName: "人际与协作",
  labName: "认知实验室",
  chronotypeName: "昼夜节律类型",
  brainName: "左右脑优势",
  learningName: "感官学习风格",
  funTitle: "趣味测试",
  funNote: "轻松的自我了解测试，结果仅供娱乐与反思。",
  notDone: "未完成",
  quickTitle: "快速入口",
  talent: "人才档案",
  portfolio: "作品集",
  cognition: "认知档案",
  timeline: "成长轨迹",
  growth: "成长页",
  integrated: "综合报告",
  profile: "个人档案",
  assessmentCenter: "测评中心",
  myPlan: "我的计划",
  pricing: "升级 Pro",
  membership: "会员方案",
  allDone: "主线测评已完成",
  remaining: "{n} 项待完成",
  bigFive: "Big Five",
  mi: "多元智能",
  values: "价值观",
  eq: "情商与社会",
  capability: "能力档案",
  cognitive: "认知能力",
};

const en: typeof zh = {
  loadError: "Unable to load your profile",
  retry: "Retry",
  greeting: "Welcome back, {name}",
  goalTitle: "Goal Journey",
  goalSub: "Organize assessments, evidence, and next steps around {role}",
  goalFit: "Current Fit",
  goalCoverage: "Evidence Coverage",
  goalCta: "Change Goal",
  chooseGoal: "Choose a Career Goal",
  chooseGoalDesc: "Pick a goal and your dashboard will organize assessments, portfolio, and growth around it.",
  chooseGoalCta: "Start Choosing",
  badgeTitle: "Ability Titles",
  normsContributorLabel: "Norm Contributor",
  brainFactTitle: "Brain Fact of the Day",
  brainFactDesc: "One small fact about your brain every day, a playful way to know yourself.",
  brainFactChallenge: "Try a 1-minute challenge: retake N-Back and aim for a higher score.",
  brainFactChallengeLocked: "Complete one objective task to unlock the daily challenge.",
  brainFactChallengeCta: "Take the Challenge",
  trialProgressTitle: "Your Pro Trial",
  trialProgressDesc: "{n} days left. You have completed {core}/6 core assessments, {courses} courses, and {streak} days of growth.",
  trialProgressCta: "See what Pro keeps tracking",
  moreToolsTitle: "More Daily Tools",
  moreToolsHint: "Daily reset, reminders, and invites",
  freePlan: "Free plan",
  proPlan: "PRO",
  trialBadge: "Trial",
  trialDays: "{n} days left",
  subscribed: "Subscribed",
  nextTitle: "Next Step",
  nextDesc: "One clear action based on your current progress.",
  todayTitle: "Today's Tasks",
  todayDesc: "One small thing today keeps your growth moving.",
  todayAssessment: "Complete {label}",
  todayLesson: "Continue {course} · {lesson}",
  todayReview: "Weekly review is due",
  todayStreakStart: "Complete one growth action to start your streak",
  todayStreak: "{n} days in a row - keep it going",
  dailyResetTitle: "Daily Reset",
  dailyResetDesc: "Five small positive-psychology practices to keep your growth rhythm.",
  dailyResetProgress: "Today {n}/5",
  dailyResetDone: "All five done today - your growth log is updated.",
  dailyGratitude: "Write 3 gratitudes",
  dailyJournal: "Write one journal line",
  dailyKindness: "Do one kind act",
  dailyMove: "Move for 20 minutes",
  dailyFocus: "10 minutes of focused practice",
  inviteTitle: "Invite Friends",
  inviteDesc: "Share your personal invite link. When a friend joins, you both get a 7-day Pro trial.",
  inviteCopy: "Copy link",
  inviteCopied: "Copied",
  inviteCount: "{n} friends invited",
  journey: "Core assessments",
  of: "/",
  start: "Start",
  view: "View",
  nextMissing: "Complete {label}",
  nextResilience: "Add your Growth & Resilience profile",
  nextLifestyle: "Add your Energy & Lifestyle profile",
  nextFinancial: "Add your Financial Health profile",
  nextMbti: "Discover your preference type",
  nextIntegrated: "View your integrated report",
  nextGrowth: "Open Growth to plan your 30 days",
  overviewTitle: "Ability Overview",
  statOverall: "Overall Profile",
  statStreak: "Growth Streak",
  statCore: "Core Done",
  statModules: "Extra Profiles",
  overviewNote: "Six core pillars plus complementary profiles. Click any bar to open its report.",
  viewCore: "Recommended",
  viewAll: "All Assessments",
  mainTitle: "Six Core Pillars",
  extraTitle: "Complementary Profiles",
  mbtiName: "MBTI",
  resilienceName: "Growth & Resilience",
  lifestyleName: "Energy & Lifestyle",
  financialName: "Financial Health",
  decisionName: "Decision Calibration",
  sjtName: "Workplace SJT",
  criticalThinkingName: "Critical Thinking",
  discName: "Work Style",
  wellbeingName: "Stress & Wellbeing",
  interpersonalName: "Interpersonal & Collaboration",
  labName: "Cognitive Lab",
  chronotypeName: "Chronotype",
  brainName: "Brain Dominance",
  learningName: "Sensory Learning",
  funTitle: "Fun Tests",
  funNote: "Light self-discovery tests. Results are for fun and reflection, not diagnosis.",
  notDone: "Not taken",
  quickTitle: "Quick Links",
  talent: "Talent Profile",
  portfolio: "Portfolio",
  cognition: "Cognitive Profile",
  timeline: "Growth Timeline",
  growth: "Growth",
  integrated: "Integrated Report",
  profile: "My Profile",
  assessmentCenter: "Assessment Center",
  myPlan: "My Plan",
  pricing: "Upgrade to Pro",
  membership: "Membership",
  allDone: "All core assessments complete",
  remaining: "{n} remaining",
  bigFive: "Big Five",
  mi: "Intelligence",
  values: "Values",
  eq: "EQ & Social",
  capability: "Capability",
  cognitive: "Cognition",
};

const ja: typeof zh = {
  loadError: "プロフィールを読み込めませんでした",
  retry: "再試行",
  greeting: "おかえりなさい、{name}",
  goalTitle: "目標ジャーニー",
  goalSub: "{role}を中心に評価・証拠・次のステップを整理します",
  goalFit: "現在の適合度",
  goalCoverage: "証拠カバレッジ",
  goalCta: "目標を変更",
  chooseGoal: "キャリア目標を選択",
  chooseGoalDesc: "目標を選ぶと、ダッシュボードが評価・ポートフォリオ・成長を目標中心に整理します。",
  chooseGoalCta: "選択を始める",
  badgeTitle: "能力タイトル",
  normsContributorLabel: "常模貢献者",
  brainFactTitle: "今日の脳トリビア",
  brainFactDesc: "毎日ひとつ、自分の脳について楽しく知る小さな事実。",
  brainFactChallenge: "1分チャレンジ：N-Backを再受験して高得点を目指しましょう。",
  brainFactChallengeLocked: "客観タスクを1つ完了すると、毎日のチャレンジが解放されます。",
  brainFactChallengeCta: "挑戦する",
  trialProgressTitle: "Pro体験中",
  trialProgressDesc: "残り{n}日。基幹評価{core}/6、コース{courses}件、連続成長{streak}日を達成しました。",
  trialProgressCta: "Proが追跡し続ける内容を見る",
  moreToolsTitle: "その他の今日のツール",
  moreToolsHint: "デイリーリセット・リマインダー・招待",
  freePlan: "無料プラン",
  proPlan: "PRO",
  trialBadge: "トライアル",
  trialDays: "残り{n}日",
  subscribed: "サブスク中",
  nextTitle: "次のステップ",
  nextDesc: "現在の進捗に基づいた、次の1つのアクションです。",
  todayTitle: "今日のタスク",
  todayDesc: "今日は小さな一歩を1つ。成長のリズムを保ちましょう。",
  todayAssessment: "「{label}」を完了する",
  todayLesson: "「{course}」を続ける・{lesson}",
  todayReview: "週間レビューの時期です",
  todayStreakStart: "1つの成長アクションで連続記録を始める",
  todayStreak: "連続{n}日。今日も続けましょう",
  dailyResetTitle: "デイリーリセット",
  dailyResetDesc: "ポジティブ心理学に基づく5つの小さな実践で、成長のリズムを保ちましょう。",
  dailyResetProgress: "今日 {n}/5",
  dailyResetDone: "今日の5つは完了。成長ログを更新しました。",
  dailyGratitude: "感謝を3つ書き出す",
  dailyJournal: "今日の振り返りを1行書く",
  dailyKindness: "誰かに小さな親切をする",
  dailyMove: "20分体を動かす",
  dailyFocus: "10分の集中練習",
  inviteTitle: "友達を招待",
  inviteDesc: "あなたの招待リンクを共有しましょう。友達が登録すると、両方に7日間のProトライアルが付与されます。",
  inviteCopy: "リンクをコピー",
  inviteCopied: "コピーしました",
  inviteCount: "{n}人の友達を招待済み",
  journey: "メインテスト",
  of: "/",
  start: "開始",
  view: "表示",
  nextMissing: "「{label}」を完了する",
  nextResilience: "成長とレジリエンスプロフィールを追加",
  nextLifestyle: "エネルギーとライフスタイルプロフィールを追加",
  nextFinancial: "ファイナンシャルヘルスプロフィールを追加",
  nextMbti: "選好タイプを知る",
  nextIntegrated: "総合レポートを見る",
  nextGrowth: "成長ページで30日間の計画を立てる",
  overviewTitle: "能力の概要",
  statOverall: "総合プロフィール",
  statStreak: "連続成長",
  statCore: "基幹完了",
  statModules: "追加プロフィール",
  overviewNote: "6つの基幹テストと補完プロフィール。バーをクリックするとレポートが開きます。",
  viewCore: "おすすめ",
  viewAll: "すべてのテスト",
  mainTitle: "6つの基幹テスト",
  extraTitle: "補完プロフィール",
  mbtiName: "MBTI",
  resilienceName: "成長とレジリエンス",
  lifestyleName: "エネルギーとライフスタイル",
  financialName: "ファイナンシャルヘルス",
  decisionName: "意思決定キャリブレーション",
  sjtName: "職場の状況判断",
  criticalThinkingName: "批判的思考",
  discName: "行動スタイル",
  wellbeingName: "ストレスとウェルビーイング",
  interpersonalName: "対人とコラボレーション",
  labName: "認知ラボ",
  chronotypeName: "クロノタイプ",
  brainName: "右脳・左脳",
  learningName: "感覚学習スタイル",
  funTitle: "お楽しみテスト",
  funNote: "軽い自己理解のためのテストです。結果は診断ではありません。",
  notDone: "未受験",
  quickTitle: "クイックリンク",
  talent: "タレントプロフィール",
  portfolio: "ポートフォリオ",
  cognition: "認知プロフィール",
  timeline: "成長のタイムライン",
  growth: "成長",
  integrated: "総合レポート",
  profile: "プロフィール",
  assessmentCenter: "テストセンター",
  myPlan: "マイプラン",
  pricing: "Proにアップグレード",
  membership: "メンバーシップ",
  allDone: "全メインテスト完了",
  remaining: "残り{n}件",
  bigFive: "ビッグファイブ",
  mi: "知能",
  values: "価値観",
  eq: "EQと社会性",
  capability: "能力",
  cognitive: "認知",
};

const pillarMeta: Record<string, { icon: React.ReactNode; titleKey: "bigFive" | "mi" | "values" | "eq" | "capability" | "cognitive"; accent: string; bar: string }> = {
  bigFive: { icon: <UserRound className="w-4 h-4" />, titleKey: "bigFive", accent: "text-indigo-400 bg-indigo-500/15", bar: "bg-indigo-500" },
  multipleIntelligence: { icon: <Brain className="w-4 h-4" />, titleKey: "mi", accent: "text-emerald-400 bg-emerald-500/15", bar: "bg-emerald-500" },
  values: { icon: <Compass className="w-4 h-4" />, titleKey: "values", accent: "text-pink-400 bg-pink-500/15", bar: "bg-pink-500" },
  eq: { icon: <HeartHandshake className="w-4 h-4" />, titleKey: "eq", accent: "text-cyan-400 bg-cyan-500/15", bar: "bg-cyan-500" },
  capability: { icon: <Ruler className="w-4 h-4" />, titleKey: "capability", accent: "text-rose-400 bg-rose-500/15", bar: "bg-rose-500" },
  cognitive: { icon: <Zap className="w-4 h-4" />, titleKey: "cognitive", accent: "text-amber-400 bg-amber-500/15", bar: "bg-amber-500" },
};

const introHref: Record<string, string> = {
  bigFive: "/assessment/big-five",
  multipleIntelligence: "/assessment/multiple-intelligence",
  values: "/assessment/values",
  eq: "/assessment/eq",
  capability: "/assessment/capability",
  cognitive: "/assessment/cognitive",
};

function Skeleton() {
  return (
    <div className="min-h-screen bg-navy-950 text-white">
      <AppHeader />
      <main className="max-w-5xl mx-auto px-6 py-8">
        <div className="animate-pulse space-y-4">
          <div className="h-8 w-64 mq-skeleton rounded-lg" />
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            {[0, 1, 2, 3].map((i) => <div key={i} className="h-28 mq-skeleton rounded-xl" />)}
          </div>
          <div className="h-72 mq-skeleton rounded-2xl" />
          <div className="h-48 mq-skeleton rounded-2xl" />
          <div className="h-40 mq-skeleton rounded-2xl" />
        </div>
      </main>
    </div>
  );
}

export default function Dashboard() {
  const router = useRouter();
  const t = useI18n(zh, en, ja);
  const { lang } = useLang();
  const zhMode = t === zh;
  const [data, setData] = useState<OverviewData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [view, setView] = useState<"core" | "all">("core");
  const [now] = useState(() => Date.now());
  const [dailyDone, setDailyDone] = useState<Record<string, boolean>>(() => {
    try {
      const raw = localStorage.getItem("mindquest-daily-reset");
      const parsed = raw ? JSON.parse(raw) : null;
      const today = new Date().toLocaleDateString("en-CA");
      return parsed && parsed.date === today ? parsed.items : {};
    } catch {
      return {};
    }
  });
  const [dailyStreak, setDailyStreak] = useState<number | null>(null);
  const [invite, setInvite] = useState<{ code: string; count: number; url: string } | null>(null);
  const [inviteCopied, setInviteCopied] = useState(false);

  async function toggleDaily(key: string) {
    if (dailyDone[key]) return;
    const next = { ...dailyDone, [key]: true };
    setDailyDone(next);
    const today = new Date().toLocaleDateString("en-CA");
    localStorage.setItem("mindquest-daily-reset", JSON.stringify({ date: today, items: next }));
    try {
      const res = await fetch("/api/growth/activity", { method: "POST" });
      if (res.ok) {
        const data = await res.json();
        setDailyStreak(typeof data.streak === "number" ? data.streak : null);
      }
    } catch {
      // The completion state is already saved locally.
    }
  }

  async function copyInvite() {
    if (!invite) return;
    await navigator.clipboard.writeText(window.location.origin + invite.url);
    setInviteCopied(true);
    setTimeout(() => setInviteCopied(false), 1600);
  }

  useEffect(() => {
    fetch("/api/growth/invite")
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (d) setInvite(d);
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    fetch("/api/profile/overview")
      .then((r) => {
        if (r.status === 401) {
          router.push("/login");
          return null;
        }
        return r.ok ? r.json() : Promise.reject();
      })
      .then((d) => {
        if (d) setData(d);
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
        setError(true);
      });
  }, [router]);

  if (loading) return <Skeleton />;

  if (error || !data) {
    return (
      <div className="min-h-screen bg-navy-950 text-white">
        <AppHeader />
        <div className="flex items-center justify-center" style={{ minHeight: "calc(100vh - 56px)" }}>
          <div className="text-center">
            <p className="text-slate-400 mb-4">{t.loadError}</p>
            <button onClick={() => window.location.reload()} className="px-4 py-2 rounded-lg bg-indigo-500 text-white text-sm font-semibold hover:bg-indigo-400 transition-colors">{t.retry}</button>
          </div>
        </div>
      </div>
    );
  }

  const doneCount = data.assessments.filter((a) => a.done).length;
  const trialDays = data.user.trialEndsAt && now ? Math.max(0, Math.ceil((new Date(data.user.trialEndsAt).getTime() - now) / 86400000)) : 0;
  const ringPct = (doneCount / 6) * 100;
  const ringGradient = ringPct > 0
    ? `conic-gradient(from 220deg, #14b8a6 0%, #34d399 ${ringPct}%, rgba(255,255,255,0.08) ${ringPct}%)`
    : `conic-gradient(from 220deg, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0.08) 100%)`;
  const nextMissing = data.assessments.find((a) => !a.done);
  let action: { text: string; href: string; cta: string };
  if (nextMissing) {
    action = {
      text: t.nextMissing.replace("{label}", zhMode ? nextMissing.labelZh : lang === "ja" ? (nextMissing.labelJa || nextMissing.labelEn) : nextMissing.labelEn),
      href: `${introHref[nextMissing.key] || "/assessment"}/take`,
      cta: t.start,
    };
  } else if (!data.resilience.done) {
    action = { text: t.nextResilience, href: "/assessment/resilience", cta: t.start };
  } else if (!data.lifestyle.done) {
    action = { text: t.nextLifestyle, href: "/assessment/lifestyle", cta: t.start };
  } else if (!data.financial.done) {
    action = { text: t.nextFinancial, href: "/assessment/financial", cta: t.start };
  } else if (!data.mbti) {
    action = { text: t.nextMbti, href: "/assessment/mbti", cta: t.start };
  } else {
    action = { text: t.nextIntegrated, href: "/report/integrated", cta: t.view };
  }

  const extra = [
    { label: t.mbtiName, metric: data.mbti ? data.mbti.type : "", href: data.mbti ? "/report/mbti/latest" : "/assessment/mbti/take", active: Boolean(data.mbti) },
    { label: t.resilienceName, metric: data.resilience.done ? `${Math.round((data.resilience.growthMindset || 3) * 20)}%` : "", href: data.resilience.done ? "/report/resilience/latest" : "/assessment/resilience/take", active: data.resilience.done },
    { label: t.lifestyleName, metric: data.lifestyle.done ? `${Math.round(data.lifestyle.energyIndex)}/100` : "", href: data.lifestyle.done ? "/report/lifestyle/latest" : "/assessment/lifestyle/take", active: data.lifestyle.done },
    { label: t.financialName, metric: data.financial.done ? `${Math.round(data.financial.financialHealthIndex)}/100` : "", href: data.financial.done ? "/report/financial/latest" : "/assessment/financial/take", active: data.financial.done },
    { label: t.decisionName, metric: data.decision.done ? `${Math.round(data.decision.decisionIndex)}/100` : "", href: data.decision.done ? "/report/decision/latest" : "/assessment/decision/take", active: data.decision.done },
    { label: t.sjtName, metric: data.sjt.done ? `${Math.round(data.sjt.overallScore)}%` : "", href: data.sjt.done ? "/report/sjt/latest" : "/assessment/sjt/take", active: data.sjt.done },
    { label: t.criticalThinkingName, metric: data.criticalThinking.done ? `${Math.round(data.criticalThinking.overallScore)}/100` : "", href: data.criticalThinking.done ? "/report/critical-thinking/latest" : "/assessment/critical-thinking/take", active: data.criticalThinking.done },
    { label: t.discName, metric: data.disc.done ? data.disc.dominant : "", href: data.disc.done ? "/report/disc/latest" : "/assessment/disc/take", active: data.disc.done },
    { label: t.wellbeingName, metric: data.wellbeing.done ? `${Math.round(data.wellbeing.wellbeingIndex)}/100` : "", href: data.wellbeing.done ? "/report/wellbeing/latest" : "/assessment/wellbeing/take", active: data.wellbeing.done },
    { label: t.interpersonalName, metric: data.interpersonal.done ? `${Math.round(data.interpersonal.empathyBalance)}/100` : "", href: data.interpersonal.done ? "/report/interpersonal/latest" : "/assessment/interpersonal/take", active: data.interpersonal.done },
    { label: t.labName, metric: data.cognitiveLab.done ? `${Math.round(data.cognitiveLab.overallScore)}/100` : "", href: data.cognitiveLab.done ? "/report/cognitive-lab/latest" : "/assessment/cognitive-lab/take", active: data.cognitiveLab.done },
  ];
  const funTests = [
    { name: t.chronotypeName, done: data.chronotype.done, metric: funTypeLabel("chronotype", data.chronotype.type, lang), href: data.chronotype.done ? "/report/chronotype/latest" : "/assessment/chronotype/take", icon: <Sunrise className="w-4 h-4" />, accent: "text-amber-400 bg-amber-500/15" },
    { name: t.brainName, done: data.brainDominance.done, metric: funTypeLabel("brain", data.brainDominance.type, lang), href: data.brainDominance.done ? "/report/brain-dominance/latest" : "/assessment/brain-dominance/take", icon: <Brain className="w-4 h-4" />, accent: "text-purple-400 bg-purple-500/15" },
    { name: t.learningName, done: data.learningStyle.done, metric: funTypeLabel("learning", data.learningStyle.type, lang), href: data.learningStyle.done ? "/report/learning-style/latest" : "/assessment/learning-style/take", icon: <GraduationCap className="w-4 h-4" />, accent: "text-teal-400 bg-teal-500/15" },
  ];
  const extraActive = extra.filter((e) => e.active).length;
  const funDone = funTests.filter((f) => f.done).length;
  const dailyItems = [
    { key: "gratitude", label: t.dailyGratitude, icon: <Heart className="w-4 h-4" />, accent: "text-rose-400 bg-rose-500/10 border-rose-500/20" },
    { key: "journal", label: t.dailyJournal, icon: <PenLine className="w-4 h-4" />, accent: "text-cyan-400 bg-cyan-500/10 border-cyan-500/20" },
    { key: "kindness", label: t.dailyKindness, icon: <HandHeart className="w-4 h-4" />, accent: "text-pink-400 bg-pink-500/10 border-pink-500/20" },
    { key: "move", label: t.dailyMove, icon: <Footprints className="w-4 h-4" />, accent: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20" },
    { key: "focus", label: t.dailyFocus, icon: <Focus className="w-4 h-4" />, accent: "text-indigo-400 bg-indigo-500/10 border-indigo-500/20" },
  ];
  const dailyCount = dailyItems.filter((d) => dailyDone[d.key]).length;
  const dailyComplete = dailyCount === dailyItems.length;
  const badgeIcon: Record<string, React.ReactNode> = {
    brain: <Brain className="w-3.5 h-3.5" />,
    gauge: <Gauge className="w-3.5 h-3.5" />,
    target: <Target className="w-3.5 h-3.5" />,
    zap: <Zap className="w-3.5 h-3.5" />,
    sparkles: <Sparkles className="w-3.5 h-3.5" />,
    crown: <Crown className="w-3.5 h-3.5" />,
    compass: <Compass className="w-3.5 h-3.5" />,
  };
  const fact = FUN_FACTS[Math.floor(now / 86400000) % FUN_FACTS.length];
  const objectiveDone = [data.nBack.done, data.processingSpeed.done, data.taskSwitching.done, data.cognitiveLab.done, data.criticalThinking.done, data.decision.done].some(Boolean);
  const challengeHref = data.nBack.done ? "/assessment/n-back/take" : "/assessments";

  return (
    <div className="min-h-screen bg-navy-950 text-white">
      <AppHeader userName={data.user.name} showUser />
      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-10 animate-fade-in">
        <div className="mq-page-head">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <h1 className="text-[26px] font-semibold tracking-tight leading-tight">{t.greeting.replace("{name}", data.user.name)}</h1>
              {data.user.plan === "pro" && <span className="mq-badge bg-pink-500/15 text-pink-400 border-pink-500/25">{t.proPlan}</span>}
              {data.user.stripeStatus && ["active", "trialing", "past_due"].includes(data.user.stripeStatus) && <span className="mq-badge bg-cyan-500/15 text-cyan-400 border-cyan-500/25">{t.subscribed}</span>}
            </div>
            <p className="text-sm text-slate-400 mt-0.5 leading-relaxed">{data.user.isTrial ? `${t.trialBadge} · ${t.trialDays.replace("{n}", String(trialDays))}` : data.user.plan === "pro" ? t.proPlan : t.freePlan}</p>
          </div>
          <div className="flex items-center gap-3">
            <PwaInstallButton />
          </div>
        </div>

        {data.goal ? (
          <section className="mq-surface mq-surface-rich rounded-xl p-5 mb-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <Target className="w-4 h-4 text-indigo-400" />
                  <h2 className="text-sm font-semibold">{t.goalTitle}</h2>
                </div>
                <p className="text-xs text-slate-400 break-words">{t.goalSub.replace("{role}", zhMode ? data.goal.nameZh : data.goal.nameEn)}</p>
              </div>
              <div className="flex items-center gap-6 shrink-0">
                <div className="text-right">
                  <p className="text-[10px] text-slate-500">{t.goalFit}</p>
                  <p className="text-xl font-semibold text-indigo-300 mq-numeral">{data.goal.fitScore != null ? `${data.goal.fitScore}%` : "—"}</p>
                </div>
                <div className="text-right">
                  <p className="text-[10px] text-slate-500">{t.goalCoverage}</p>
                  <p className="text-xl font-semibold text-slate-200 mq-numeral">{Math.round(data.goal.coverage * 100)}%</p>
                </div>
                <Link href="/goal" className="mq-ghost-btn px-3 py-2 text-xs">{t.goalCta}</Link>
              </div>
            </div>
            <div className="h-1.5 bg-navy-850/60 rounded-full overflow-hidden mt-4">
              <div className="h-full bg-gradient-to-r from-indigo-500 to-emerald-400 rounded-full" style={{ width: `${data.goal.fitScore ?? 0}%` }} />
            </div>
          </section>
        ) : (
          <section className="mq-surface mq-surface-rich rounded-xl p-5 mb-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <Target className="w-4 h-4 text-indigo-400" />
                  <h2 className="text-sm font-semibold">{t.chooseGoal}</h2>
                </div>
                <p className="text-xs text-slate-400">{t.chooseGoalDesc}</p>
              </div>
              <Link href="/goal" className="mq-primary-btn px-4 py-2 text-xs">{t.chooseGoalCta}<ArrowRight className="w-3.5 h-3.5" /></Link>
            </div>
          </section>
        )}

        {data.user.isTrial && data.user.trialEndsAt && (
          <section className="mq-surface mq-surface-rich rounded-xl p-5 mb-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <Crown className="w-4 h-4 text-pink-400" />
                  <h2 className="text-sm font-semibold">{t.trialProgressTitle}</h2>
                </div>
                <p className="text-xs text-slate-400">
                  {t.trialProgressDesc
                    .replace("{n}", String(Math.max(0, trialDays)))
                    .replace("{core}", String(doneCount))
                    .replace("{courses}", String(data.growth.done))
                    .replace("{streak}", String(data.today.streak))}
                </p>
              </div>
              <Link href="/pricing" className="mq-primary-btn px-4 py-2 text-xs shrink-0">{t.trialProgressCta}<ArrowRight className="w-3.5 h-3.5" /></Link>
            </div>
          </section>
        )}

        <section className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-8">
          {[
            { label: t.statOverall, value: data.overallScore != null ? `${Math.round(data.overallScore)}%` : "—", icon: <Sparkles className="w-4 h-4" />, accent: "text-indigo-400 bg-indigo-500/15" },
            { label: t.statStreak, value: `${data.today.streak}`, icon: <TrendingUp className="w-4 h-4" />, accent: "text-emerald-400 bg-emerald-500/15" },
            { label: t.statCore, value: `${doneCount}/6`, icon: <CheckCircle2 className="w-4 h-4" />, accent: "text-cyan-400 bg-cyan-500/15" },
            { label: t.statModules, value: `${extraActive + funDone + (data.mbti ? 1 : 0)}`, icon: <Compass className="w-4 h-4" />, accent: "text-violet-400 bg-violet-500/15" },
          ].map((card) => (
            <div key={card.label} className="mq-surface mq-stat-card">
              <div>
                <p className="mq-stat-label">{card.label}</p>
                <p className="mq-stat-value mq-numeral">{card.value}</p>
              </div>
              <span className={"mq-stat-icon " + card.accent}>{card.icon}</span>
            </div>
          ))}
        </section>

        <section className="grid grid-cols-1 lg:grid-cols-5 gap-6 mb-8">
          <div className="lg:col-span-3 relative overflow-hidden rounded-2xl mq-surface mq-surface-rich mq-accent-glow p-6 md:p-8">
          <div className="pointer-events-none absolute inset-0 mq-hero-wash" />
          <div className="pointer-events-none absolute inset-0 mq-dotgrid opacity-30" />
          <div className="relative">
            <div className="flex flex-wrap items-center justify-between gap-5 mb-5">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <Sparkles className="w-4 h-4 text-indigo-400" />
                  <h2 className="text-sm font-semibold">{t.todayTitle}</h2>
                  {data.badges.main && (
                    <span className="mq-badge text-amber-300 border-amber-500/25 bg-amber-500/10">
                      {badgeIcon[data.badges.main.icon] || <Sparkles className="w-3 h-3" />}
                      {zhMode ? data.badges.main.labelZh : lang === "ja" ? data.badges.main.labelJa : data.badges.main.labelEn}
                    </span>
                  )}
                  {data.normsOptIn && (
                    <span className="mq-badge text-emerald-300 border-emerald-500/25 bg-emerald-500/10">
                      <ShieldCheck className="w-3 h-3" />{t.normsContributorLabel}
                    </span>
                  )}
                </div>
                <p className="text-xs text-slate-500">{t.todayDesc}</p>
              </div>
              <div className="flex items-center gap-4 shrink-0">
                <div className="text-right">
                  <p className="text-xs font-mono text-slate-300">{doneCount}{t.of}6</p>
                  <p className="text-[10px] text-slate-500">{doneCount === 6 ? t.allDone : t.remaining.replace("{n}", String(6 - doneCount))}</p>
                </div>
                <div className="relative h-12 w-12 rounded-full shrink-0" style={{ background: ringGradient }}>
                  <div className="absolute rounded-full bg-navy-950 flex items-center justify-center" style={{ inset: 5 }}>
                    <span className="mq-numeral text-xs font-semibold text-slate-200">{doneCount}<span className="text-[8px] text-slate-500 ml-0.5">{t.of}6</span></span>
                  </div>
                </div>
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-3 rounded-xl border border-amber-500/20 bg-amber-500/5 px-3.5 py-2.5">
                <div className="min-w-0">
                  <p className="text-[10px] text-amber-400/80 mb-0.5">{t.brainFactTitle}</p>
                  <p className="text-xs text-slate-300 leading-relaxed">{zhMode ? fact.zh : lang === "ja" ? fact.ja : fact.en}</p>
                </div>
                <Link href={challengeHref} className="inline-flex items-center gap-1 text-[10px] text-amber-400 shrink-0">{objectiveDone ? t.brainFactChallengeCta : t.brainFactChallengeLocked}<ArrowRight className="w-3 h-3" /></Link>
              </div>
              {!data.today.allCoreDone && data.today.nextAssessment && (
                <Link href={action.href} className="mq-task-row hover:border-indigo-500/40">
                  <span className="mq-icon-tile w-8 h-8 shrink-0"><Compass className="w-4 h-4 text-indigo-400" /></span>
                  <span className="flex-1 min-w-0 text-xs text-slate-300 leading-relaxed">{t.todayAssessment.replace("{label}", zhMode ? data.today.nextAssessment.labelZh : lang === "ja" ? (data.today.nextAssessment.labelJa || data.today.nextAssessment.labelEn) : data.today.nextAssessment.labelEn)}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-slate-600 shrink-0" />
                </Link>
              )}
              {data.today.nextLesson && (
                <Link href={`/growth/courses/${data.today.nextLesson.courseId}`} className="mq-task-row hover:border-emerald-500/40">
                  <span className="mq-icon-tile w-8 h-8 shrink-0"><TrendingUp className="w-4 h-4 text-emerald-400" /></span>
                  <span className="flex-1 min-w-0 text-xs text-slate-300 leading-relaxed">{t.todayLesson.replace("{course}", zhMode ? data.today.nextLesson.courseTitleZh : data.today.nextLesson.courseTitleEn).replace("{lesson}", zhMode ? data.today.nextLesson.lessonTitleZh : data.today.nextLesson.lessonTitleEn)}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-slate-600 shrink-0" />
                </Link>
              )}
              {data.today.reviewDue && (
                <Link href="/growth" className="mq-task-row hover:border-amber-500/40">
                  <span className="mq-icon-tile w-8 h-8 shrink-0"><CheckCircle2 className="w-4 h-4 text-amber-400" /></span>
                  <span className="flex-1 min-w-0 text-xs text-slate-300 leading-relaxed">{t.todayReview}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-slate-600 shrink-0" />
                </Link>
              )}
              <Link href="/growth" className="mq-task-row hover:border-rose-500/40">
                <span className="mq-icon-tile w-8 h-8 shrink-0"><Sparkles className="w-4 h-4 text-rose-400" /></span>
                <span className="flex-1 min-w-0 text-xs text-slate-300 leading-relaxed">{data.today.streak === 0 ? t.todayStreakStart : t.todayStreak.replace("{n}", String(data.today.streak))}</span>
                <ArrowRight className="w-3.5 h-3.5 text-slate-600 shrink-0" />
              </Link>
            </div>
          </div>
          </div>
          <div className="lg:col-span-2">
            <ProactiveCoachPanel />
          </div>
        </section>

        <details className="mq-surface rounded-xl p-4 mb-8 group">
          <summary className="cursor-pointer select-none flex flex-wrap items-center justify-between gap-2 text-sm font-semibold text-slate-200">
            <span className="flex items-center gap-2"><Sparkles className="w-4 h-4 text-emerald-400" />{t.moreToolsTitle}</span>
            <span className="text-[10px] font-normal text-slate-500">{t.moreToolsHint}</span>
          </summary>
          <div className="mt-4 space-y-6">
        <section className="rounded-2xl border border-emerald-500/20 bg-gradient-to-br from-emerald-500/10 via-navy-900/80 to-navy-950/80 p-5 md:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div className="flex items-center gap-2.5">
              <span className="mq-icon-tile w-8 h-8 shrink-0"><Heart className="w-4 h-4 text-emerald-400" /></span>
              <div>
                <h2 className="text-sm font-semibold">{t.dailyResetTitle}</h2>
                <p className="text-xs text-slate-500">{t.dailyResetDesc}</p>
              </div>
            </div>
            <div className="text-right shrink-0">
              <p className="text-xs font-mono text-emerald-400">{t.dailyResetProgress.replace("{n}", String(dailyCount))}</p>
              <div className="w-28 h-1.5 bg-navy-850/60 rounded-full overflow-hidden mt-1.5 ml-auto">
                <div className="h-full bg-emerald-500 rounded-full transition-all" style={{ width: (dailyCount / dailyItems.length) * 100 + "%" }} />
              </div>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {dailyItems.map((item) => {
              const done = Boolean(dailyDone[item.key]);
              return (
                <button
                  key={item.key}
                  onClick={() => toggleDaily(item.key)}
                  disabled={done}
                  aria-pressed={done}
                  className={
                    "flex min-h-[72px] items-center gap-2.5 rounded-xl border px-3.5 py-3 text-left transition-colors " +
                    (done ? "border-emerald-500/40 bg-emerald-500/10" : "border-white/10 bg-white/[0.03] hover:border-emerald-500/40 hover:bg-emerald-500/5")
                  }
                >
                  <span className={"w-8 h-8 rounded-lg flex items-center justify-center shrink-0 border " + (done ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-400" : item.accent)}>{item.icon}</span>
                  <span className="flex-1 min-w-0">
                    <span className={"block text-xs font-medium leading-snug break-words " + (done ? "text-emerald-300" : "text-slate-200")}>{item.label}</span>
                  </span>
                  {done && <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />}
                </button>
              );
            })}
          </div>
          {dailyComplete && (
            <p className="mt-3 text-xs text-emerald-400 flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5" />
              {t.dailyResetDone}
              {dailyStreak !== null && <span className="text-slate-400">· {t.todayStreak.replace("{n}", String(dailyStreak))}</span>}
            </p>
          )}
        </section>

        <RemindersPanel />

        {invite && (
          <section className="mb-8 rounded-2xl border border-violet-500/20 bg-gradient-to-br from-violet-500/10 via-navy-900/80 to-navy-950/80 p-5 md:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <div className="flex items-center gap-2.5">
                <span className="mq-icon-tile w-8 h-8 shrink-0"><Users className="w-4 h-4 text-violet-400" /></span>
                <div>
                  <h2 className="text-sm font-semibold">{t.inviteTitle}</h2>
                  <p className="text-xs text-slate-500">{t.inviteDesc}</p>
                </div>
              </div>
              <span className="text-[10px] px-2.5 py-1 rounded-full bg-violet-500/10 text-violet-400 border border-violet-500/20">{t.inviteCount.replace("{n}", String(invite.count))}</span>
            </div>
            <div className="flex gap-3">
              <input readOnly value={`${window.location.origin}${invite.url}`} aria-label={t.inviteCopy} className="mq-input flex-1 min-w-0 text-xs" />
              <button onClick={copyInvite} className="mq-ghost-btn px-3 py-2 text-xs shrink-0">{inviteCopied ? t.inviteCopied : t.inviteCopy}</button>
            </div>
          </section>
        )}

          </div>
        </details>

        <section className="mb-8">
          <div className="mq-section-head">
            <span className="w-1.5 h-1.5 rounded-full bg-teal-400/80 shrink-0" />
            <TrendingUp className="w-4 h-4 text-emerald-400" />
            <h2 className="text-sm font-semibold">{t.overviewTitle}</h2>
            <span className="mq-eyebrow">{t.journey} {doneCount}/6</span>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
            <p className="text-xs text-slate-400">{t.overviewNote}</p>
            <div className="mq-seg">
              <button onClick={() => setView("core")} aria-pressed={view === "core"}>{t.viewCore}</button>
              <button onClick={() => setView("all")} aria-pressed={view === "all"}>{t.viewAll}</button>
            </div>
          </div>

          <div className="mb-6">
            <div className="mq-section-head mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-teal-400/80 shrink-0" />
              <p className="mq-eyebrow">{t.mainTitle}</p>
              <span className="text-[10px] text-slate-600 ml-auto">{doneCount}/6</span>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 mq-stagger">
              {data.assessments.map((a) => {
                const meta = pillarMeta[a.key] || pillarMeta.bigFive;
                return (
                  <Link key={a.key} href={a.done ? a.href : `${introHref[a.key]}/take`} className="mq-surface mq-surface-hover mq-hover-glow p-4 rounded-xl group flex flex-col min-h-[154px]">
                    <div className={"w-9 h-9 rounded-xl flex items-center justify-center mb-3 " + meta.accent}>{meta.icon}</div>
                    <p className="text-xs font-semibold mb-2 text-slate-200">{t[meta.titleKey]}</p>
                    <div className="mq-progress mb-3 mt-auto">
                      <span className={meta.bar} style={{ width: (a.done ? a.score : 0) + "%" }} />
                    </div>
                    <span className="mq-card-status" data-done={a.done}>{a.done ? Math.round(a.score) + "%" : t.notDone}</span>
                  </Link>
                );
              })}
            </div>
          </div>

          {view === "all" && (
          <div>
            <div className="mq-section-head mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-teal-400/80 shrink-0" />
              <p className="mq-eyebrow">{t.extraTitle}</p>
              <span className="text-[10px] text-slate-600 ml-auto">{extraActive}/{extra.length}</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mq-stagger">
              {extra.map((item) => (
                <Link key={item.label} href={item.href} className="mq-surface mq-surface-hover mq-hover-glow flex items-center justify-between gap-3 p-4 rounded-xl group">
                  <span className="min-w-0">
                    <span className={"block text-xs font-medium leading-snug break-words " + (item.active ? "text-slate-200" : "text-slate-500")}>{item.label}</span>
                    <span className={"block text-[10px] font-mono mt-1 " + (item.active ? "text-emerald-400" : "text-slate-600")}>{item.metric || t.notDone}</span>
                  </span>
                  {item.active && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 transition-transform group-hover:scale-110" />}
                </Link>
              ))}
            </div>
          </div>
          )}
        </section>

        {view === "all" && (
        <section className="mb-8">
          <div className="mq-section-head">
            <span className="w-1.5 h-1.5 rounded-full bg-teal-400/80 shrink-0" />
            <Sunrise className="w-4 h-4 text-amber-400" />
            <h2 className="text-sm font-semibold">{t.funTitle}</h2>
            <span className="mq-eyebrow">{funDone}/3 · {t.funNote}</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mq-stagger">
            {funTests.map((item) => (
              <Link key={item.name} href={item.href} className={"mq-surface mq-surface-hover mq-hover-glow rounded-2xl p-4 group " + (item.done ? "" : "border-dashed")}>
                <div className="flex items-center gap-2 mb-3">
                  <div className={"w-8 h-8 rounded-lg flex items-center justify-center transition-transform group-hover:scale-110 " + item.accent}>{item.icon}</div>
                  <p className="text-sm font-semibold truncate">{item.name}</p>
                </div>
                <p className={"text-lg font-bold mb-2 break-words " + (item.done ? "text-slate-100" : "text-slate-600")}>{item.done ? item.metric : t.notDone}</p>
                <span className="inline-flex items-center gap-1 text-xs text-indigo-400 transition-all group-hover:gap-1.5">{item.done ? t.view : t.start}<ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-0.5" /></span>
              </Link>
            ))}
          </div>
        </section>
        )}

        <section className="mb-8">
          <div className="mq-section-head mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-teal-400/80 shrink-0" />
            <Compass className="w-4 h-4 text-indigo-400" />
            <h2 className="text-sm font-semibold">{t.quickTitle}</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 mq-stagger">
            <Link href="/plan" className="mq-surface mq-surface-hover mq-hover-glow flex items-center gap-2.5 p-4 rounded-xl border-amber-500/20 group">
              <span className="mq-icon-tile w-8 h-8 shrink-0"><Sparkles className="w-4 h-4 text-amber-400" /></span><span className="text-xs font-medium leading-snug break-words min-w-0 flex-1">{t.myPlan}</span><ArrowRight className="w-3.5 h-3.5 text-slate-600 group-hover:text-amber-400 group-hover:translate-x-0.5 transition-all shrink-0" />
            </Link>
            <Link href="/assessments" className="mq-surface mq-surface-hover mq-hover-glow flex items-center gap-2.5 p-4 rounded-xl group">
              <span className="mq-icon-tile w-8 h-8 shrink-0"><Compass className="w-4 h-4 text-indigo-400" /></span><span className="text-xs font-medium leading-snug break-words min-w-0 flex-1">{t.assessmentCenter}</span><ArrowRight className="w-3.5 h-3.5 text-slate-600 group-hover:text-indigo-400 group-hover:translate-x-0.5 transition-all shrink-0" />
            </Link>
            <Link href="/report/integrated" className="mq-surface mq-surface-hover mq-hover-glow flex items-center gap-2.5 p-4 rounded-xl border-indigo-500/20 group">
              <span className="mq-icon-tile w-8 h-8 shrink-0"><Sparkles className="w-4 h-4 text-indigo-400" /></span><span className="text-xs font-medium leading-snug break-words min-w-0 flex-1">{t.integrated}</span><ArrowRight className="w-3.5 h-3.5 text-slate-600 group-hover:text-indigo-400 group-hover:translate-x-0.5 transition-all shrink-0" />
            </Link>
            <Link href="/report/talent" className="mq-surface mq-surface-hover mq-hover-glow flex items-center gap-2.5 p-4 rounded-xl border-emerald-500/20 group">
              <span className="mq-icon-tile w-8 h-8 shrink-0"><Briefcase className="w-4 h-4 text-emerald-400" /></span><span className="text-xs font-medium leading-snug break-words min-w-0 flex-1">{t.talent}</span><ArrowRight className="w-3.5 h-3.5 text-slate-600 group-hover:text-emerald-400 group-hover:translate-x-0.5 transition-all shrink-0" />
            </Link>
            <Link href="/growth" className="mq-surface mq-surface-hover mq-hover-glow flex items-center gap-2.5 p-4 rounded-xl border-cyan-500/20 group">
              <span className="mq-icon-tile w-8 h-8 shrink-0"><TrendingUp className="w-4 h-4 text-cyan-400" /></span><span className="text-xs font-medium leading-snug break-words min-w-0 flex-1">{t.growth}</span><ArrowRight className="w-3.5 h-3.5 text-slate-600 group-hover:text-cyan-400 group-hover:translate-x-0.5 transition-all shrink-0" />
            </Link>
            <Link href="/pricing" className="mq-surface mq-surface-hover mq-hover-glow flex items-center gap-2.5 p-4 rounded-xl border-pink-500/20 group">
              <span className="mq-icon-tile w-8 h-8 shrink-0"><Crown className="w-4 h-4 text-pink-400" /></span><span className="text-xs font-medium leading-snug break-words min-w-0 flex-1">{data.user.plan === "pro" ? t.membership : t.pricing}</span><ArrowRight className="w-3.5 h-3.5 text-slate-600 group-hover:text-pink-400 group-hover:translate-x-0.5 transition-all shrink-0" />
            </Link>
            <Link href="/portfolio" className="mq-surface mq-surface-hover mq-hover-glow flex items-center gap-2.5 p-4 rounded-xl border-emerald-500/20 group">
              <span className="mq-icon-tile w-8 h-8 shrink-0"><FolderKanban className="w-4 h-4 text-emerald-400" /></span><span className="text-xs font-medium leading-snug break-words min-w-0 flex-1">{t.portfolio}</span><ArrowRight className="w-3.5 h-3.5 text-slate-600 group-hover:text-emerald-400 group-hover:translate-x-0.5 transition-all shrink-0" />
            </Link>
            <Link href="/report/cognition" className="mq-surface mq-surface-hover mq-hover-glow flex items-center gap-2.5 p-4 rounded-xl border-cyan-500/20 group">
              <span className="mq-icon-tile w-8 h-8 shrink-0"><Brain className="w-4 h-4 text-cyan-400" /></span><span className="text-xs font-medium leading-snug break-words min-w-0 flex-1">{t.cognition}</span><ArrowRight className="w-3.5 h-3.5 text-slate-600 group-hover:text-cyan-400 group-hover:translate-x-0.5 transition-all shrink-0" />
            </Link>
            <Link href="/timeline" className="mq-surface mq-surface-hover mq-hover-glow flex items-center gap-2.5 p-4 rounded-xl border-indigo-500/20 group">
              <span className="mq-icon-tile w-8 h-8 shrink-0"><CalendarDays className="w-4 h-4 text-indigo-400" /></span><span className="text-xs font-medium leading-snug break-words min-w-0 flex-1">{t.timeline}</span><ArrowRight className="w-3.5 h-3.5 text-slate-600 group-hover:text-indigo-400 group-hover:translate-x-0.5 transition-all shrink-0" />
            </Link>
          </div>
        </section>
      </main>
      <Onboarding enabled={data.completion.sixDone === 0} />
    </div>
  );
}
