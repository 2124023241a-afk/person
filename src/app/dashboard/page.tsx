"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import AppHeader from "@/components/app-header";
import ProUpsellBanner from "@/components/pro-upsell-banner";
import { useI18n } from "@/lib/i18n";
import {
  ArrowRight,
  Brain,
  Briefcase,
  CheckCircle2,
  Compass,
  Crown,
  Download,
  FileText,
  Gauge,
  HeartHandshake,
  History,
  LayoutDashboard,
  Puzzle,
  RotateCcw,
  Ruler,
  Sparkles,
  TrendingUp,
  Trash2,
  UserRound,
  Zap,
} from "lucide-react";

interface Profile {
  user: { id: string; name: string; email: string };
  plan: "free" | "pro";
  bigFive: Record<string, number> & { completedAt: string } | null;
  multipleIntelligence: Record<string, number> & { completedAt: string } | null;
  assessmentsCompleted: number;
}

const bfLabelsEn: Record<string, string> = { openness: "Openness", conscientiousness: "Conscientiousness", extraversion: "Extraversion", agreeableness: "Agreeableness", neuroticism: "Emotional Stability" };
const bfLabelsZh: Record<string, string> = { openness: "经验开放性", conscientiousness: "尽责性", extraversion: "外向性", agreeableness: "宜人性", neuroticism: "情绪稳定性" };
const bfColors: Record<string, string> = { openness: "#5e6ad2", conscientiousness: "#4cb782", extraversion: "#f5a623", agreeableness: "#e57cd8", neuroticism: "#4da8da" };
const bfOrder = ["openness", "conscientiousness", "extraversion", "agreeableness", "neuroticism"];
const miOrder = ["linguistic", "logicalMathematical", "spatial", "musical", "bodilyKinesthetic", "interpersonal", "intrapersonal", "naturalistic"];
const miLabelsEn: Record<string, string> = { linguistic: "Language", logicalMathematical: "Logic & Math", spatial: "Spatial", musical: "Musical", bodilyKinesthetic: "Physical", interpersonal: "Social", intrapersonal: "Self-Awareness", naturalistic: "Nature" };
const miLabelsZh: Record<string, string> = { linguistic: "语言", logicalMathematical: "逻辑数学", spatial: "空间", musical: "音乐", bodilyKinesthetic: "身体运动", interpersonal: "人际", intrapersonal: "内省", naturalistic: "自然观察" };

const zh = {
  loadError: "无法加载你的档案",
  retry: "重试",
  greeting: "欢迎回来，{name}",
  profileTitle: "我的档案",
  allComplete: "全部测评已完成",
  remaining: "项测评待完成",
  complete: "已完成",
  assessmentsSuffix: "次测评",
  oneAssessment: "次测评",
  retake: "重测",
  report: "查看报告",
  history: "历史",
  take: "开始",
  view: "查看",
  completedOn: "完成于",
  bfEmpty: "完成大五人格测评，揭示你的人格画像。",
  bfTitle: "Big Five 大五人格",
  cogTitle: "认知能力",
  cogSub: "推理 + 记忆 + 速度",
  overall: "总分",
  cogEmpty: "测量你的推理、记忆与加工速度。",
  profileStatus: "档案进度",
  assessments: "测评",
  profileCompleteTag: "档案已完整",
  profileOverviewTitle: "个人数据总览",
  profileOverviewDesc: "六项测评、MBTI、人才匹配与成长进度整合成一份档案。",
  profileOverviewCta: "查看总览",
  miTitle: "多元智能",
  miEmpty: "发现你独特的智能结构。",
  levelHigh: "高",
  levelAbove: "高于平均",
  levelAverage: "平均",
  levelBelow: "低于平均",
  levelLow: "低",
  stepLabel: "第 {n} 步",
  nextStep: "下一步",
  lockedStep: "待完成",
  start: "开始测评",
  bfJourneyDesc: "先建立人格基线，了解你的行为倾向。",
  miJourneyDesc: "接着绘制你的八维智能结构。",
  cogJourneyDesc: "最后测量推理、记忆与速度。",
  valuesTitle: "价值观",
  valuesJourneyDesc: "识别你做决定时最看重的价值取向。",
  valuesEmpty: "发现驱动你的价值取向。",
  eqTitle: "情绪与社交",
  eqJourneyDesc: "测量自我觉察、情绪调节、同理心、沟通、冲突处理与合作影响。",
  eqEmpty: "了解你在现实关系中的关键能力。",
  capabilityTitle: "综合能力档案",
  capabilityJourneyDesc: "量化身体与运动、语言与沟通、工作与执行能力。",
  capabilityEmpty: "建立一份覆盖身体、语言与工作的能力档案。",
  integratedTitle: "综合建议报告",
  integratedDesc: "把人格、智能与认知整合成一份可执行的个人建议。",
  integratedCta: "查看综合建议",
  integratedLocked: "完成全部六项测评后自动生成",
  talentTitle: "人才档案",
  talentDesc: "把六项测评结果转成岗位匹配、能力优势与职业方向，可生成企业分享链接。",
  talentCta: "查看人才档案",
  growthTitle: "个人成长",
  growthDesc: "学习推荐课程、记录进度，并查看别人的成长故事。",
  growthCta: "开始成长",
  mbtiTitle: "MBTI 偏好测试",
  mbtiDesc: "了解你的偏好类型，作为自我反思与职业探索的补充。",
  mbtiCtaDone: "查看报告",
  mbtiCtaStart: "去测试",
  privacyTitle: "数据与隐私",
  exportData: "导出数据",
  deleteAccount: "删除账号",
  deleteConfirm: "确定删除账号和全部测评数据？此操作不可撤销。",
  proBadge: "PRO",
  upgradeTitle: "升级 Pro",
  upgradeDesc: "解锁 30 天成长计划、综合报告完整行动建议、单项报告深度推荐与无限重测。",
  upgradeCta: "查看方案",
};

const en: typeof zh = {
  loadError: "Unable to load your profile",
  retry: "Retry",
  greeting: "Welcome back, {name}",
  profileTitle: "Your Profile",
  allComplete: "All assessments complete",
  remaining: " assessment(s) remaining",
  complete: "Completed",
  assessmentsSuffix: " assessments",
  oneAssessment: " - 1 assessment",
  retake: "Retake",
  report: "Report",
  history: "History",
  take: "Take",
  view: "View",
  completedOn: "Completed",
  bfEmpty: "Complete the Big Five assessment to reveal your personality profile.",
  bfTitle: "Big Five Personality",
  cogTitle: "Cognitive Ability",
  cogSub: "Reasoning + Memory + Speed",
  overall: "Overall",
  cogEmpty: "Measure your reasoning, memory, and processing speed.",
  profileStatus: "Profile Status",
  assessments: "Assessments",
  profileCompleteTag: "Profile complete",
  profileOverviewTitle: "Profile Overview",
  profileOverviewDesc: "All six assessments, MBTI, talent matches, and growth progress in one profile.",
  profileOverviewCta: "View overview",
  miTitle: "Multiple Intelligences",
  miEmpty: "Discover your unique intelligence profile.",
  levelHigh: "High",
  levelAbove: "Above Avg",
  levelAverage: "Average",
  levelBelow: "Below Avg",
  levelLow: "Low",
  stepLabel: "Step {n}",
  nextStep: "Next",
  lockedStep: "Upcoming",
  start: "Start",
  bfJourneyDesc: "Build your personality baseline and understand how you tend to think and act.",
  miJourneyDesc: "Map the eight dimensions of your intellectual strengths.",
  cogJourneyDesc: "Measure reasoning, memory, and processing speed.",
  valuesTitle: "Values",
  valuesJourneyDesc: "See which value types matter most when you make decisions.",
  valuesEmpty: "Discover the value priorities that drive you.",
  eqTitle: "EQ & Social",
  eqJourneyDesc: "Measure self-awareness, emotion regulation, empathy, communication, conflict, and collaboration.",
  eqEmpty: "See your key skills in real relationships.",
  capabilityTitle: "Capability Profile",
  capabilityJourneyDesc: "Quantify body & athletic, language, and work execution capabilities.",
  capabilityEmpty: "Build a profile spanning body, language, and work.",
  integratedTitle: "Integrated Advice",
  integratedDesc: "Personality, intelligence, and cognition combined into one actionable plan.",
  integratedCta: "View Integrated Advice",
  integratedLocked: "Unlocks after all six assessments",
  talentTitle: "Talent Profile",
  talentDesc: "Turn your six assessments into role fit, strengths, and career directions - shareable with employers.",
  talentCta: "View Talent Profile",
  growthTitle: "Personal Growth",
  growthDesc: "Learn recommended courses, track progress, and read how others grow.",
  growthCta: "Start growing",
  mbtiTitle: "MBTI Preference Test",
  mbtiDesc: "Discover your preference type as a complement to self-reflection and career exploration.",
  mbtiCtaDone: "View report",
  mbtiCtaStart: "Take test",
  privacyTitle: "Data & Privacy",
  exportData: "Export Data",
  deleteAccount: "Delete Account",
  deleteConfirm: "Delete your account and all assessment data? This cannot be undone.",
  proBadge: "PRO",
  upgradeTitle: "Upgrade to Pro",
  upgradeDesc: "Unlock the 30-day growth plan, full integrated advice, deep report recommendations, and unlimited retakes.",
  upgradeCta: "View plans",
};

function Skeleton({ className = "" }: { className?: string }) {
  return <div className={"animate-pulse rounded-lg bg-navy-850/50 " + className} />;
}

function DashboardSkeleton() {
  return (
    <div className="min-h-screen bg-navy-950 text-white">
      <AppHeader />
      <main className="max-w-6xl mx-auto px-6 py-8">
        <Skeleton className="w-56 h-7 mb-2" />
        <Skeleton className="w-72 h-4 mb-8" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-8">
          {[0, 1, 2].map((i) => <Skeleton key={i} className="h-40" />)}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <Skeleton className="h-80" />
            <Skeleton className="h-56" />
          </div>
          <div className="space-y-6">
            <Skeleton className="h-44" />
            <Skeleton className="h-80" />
          </div>
        </div>
      </main>
    </div>
  );
}

export default function Dashboard() {
  const router = useRouter();
  const t = useI18n(zh, en);
  const zhMode = t === zh;
  const bfLabels = zhMode ? bfLabelsZh : bfLabelsEn;
  const miLabels = zhMode ? miLabelsZh : miLabelsEn;
  const [profile, setProfile] = useState<Profile | null>(null);
  const [bfCount, setBfCount] = useState(0);
  const [miCount, setMiCount] = useState(0);
  const [cogCount, setCogCount] = useState(0);
  const [cogScore, setCogScore] = useState<number | null>(null);
  const [valuesCount, setValuesCount] = useState(0);
  const [eqCount, setEqCount] = useState(0);
  const [capabilityCount, setCapabilityCount] = useState(0);
  const [mbtiCount, setMbtiCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  function finishLoading(err: boolean) {
    setLoading(false);
    if (err) setError(true);
  }

  useEffect(() => {
    let cancelled = false;
    const timeout = setTimeout(() => {
      if (!cancelled) finishLoading(true);
    }, 8000);
    fetch("/api/user/profile").then(r => {
      if (!r.ok) {
        if (r.status === 401) router.push("/login");
        return null;
      }
      return r.json();
    })
      .then(data => {
        if (cancelled) return;
        clearTimeout(timeout);
        if (!data) {
          finishLoading(true);
          return null;
        }
        setProfile(data);
        finishLoading(false);
        return data;
      })
      .then(data => {
        if (!cancelled && data) {
          Promise.all([
            fetch("/api/assessment/big-five/history").then(r => r.ok ? r.json() : null),
            fetch("/api/assessment/multiple-intelligence/history").then(r => r.ok ? r.json() : null),
            fetch("/api/assessment/cognitive/latest").then(r => r.ok ? r.json() : null),
            fetch("/api/assessment/values/history").then(r => r.ok ? r.json() : null),
            fetch("/api/assessment/eq/history").then(r => r.ok ? r.json() : null),
            fetch("/api/assessment/capability/history").then(r => r.ok ? r.json() : null),
            fetch("/api/assessment/mbti/latest").then(r => r.ok ? r.json() : null),
          ]).then(([bfD, miD, cogD, valuesD, eqD, capabilityD, mbtiD]) => {
            if (cancelled) return;
            if (bfD) setBfCount(bfD.count);
            if (miD) setMiCount(miD.count);
            if (cogD && cogD.current) {
              setCogCount(cogD.totalAssessments);
              setCogScore(cogD.current.overallScore);
            }
            if (valuesD) setValuesCount(valuesD.count);
            if (eqD) setEqCount(eqD.count);
            if (capabilityD) setCapabilityCount(capabilityD.count);
            if (mbtiD && mbtiD.current) setMbtiCount(mbtiD.totalAssessments || 1);
          });
        }
      })
      .catch(() => {
        if (!cancelled) {
          clearTimeout(timeout);
          finishLoading(true);
        }
      });
    return () => {
      cancelled = true;
      clearTimeout(timeout);
    };
  }, [router]);

  if (error) {
    return <div className="min-h-screen bg-navy-950 flex items-center justify-center"><div className="text-center"><p className="text-slate-400 mb-3">{t.loadError}</p><button onClick={() => window.location.reload()} className="px-4 py-2 rounded-lg bg-indigo-500 text-white text-sm font-semibold hover:bg-indigo-400 transition-colors">{t.retry}</button></div></div>;
  }
  if (loading || !profile) return <DashboardSkeleton />;

  const { bigFive, multipleIntelligence: mi } = profile;
  const totalCompleted = (bfCount > 0 ? 1 : 0) + (miCount > 0 ? 1 : 0) + (cogCount > 0 ? 1 : 0) + (valuesCount > 0 ? 1 : 0) + (eqCount > 0 ? 1 : 0) + (capabilityCount > 0 ? 1 : 0);
  const remaining = 6 - totalCompleted;

  const steps = [
    {
      key: "bigFive",
      icon: <UserRound className="w-4 h-4" />,
      title: t.bfTitle,
      desc: t.bfJourneyDesc,
      href: bigFive ? "/report/big-five/latest" : "/assessment/big-five",
      done: Boolean(bigFive),
      accent: "indigo",
    },
    {
      key: "mi",
      icon: <Brain className="w-4 h-4" />,
      title: t.miTitle,
      desc: t.miJourneyDesc,
      href: mi ? "/report/multiple-intelligence/latest" : "/assessment/multiple-intelligence",
      done: miCount > 0,
      accent: "emerald",
    },
    {
      key: "values",
      icon: <Compass className="w-4 h-4" />,
      title: t.valuesTitle,
      desc: t.valuesJourneyDesc,
      href: valuesCount > 0 ? "/report/values/latest" : "/assessment/values",
      done: valuesCount > 0,
      accent: "pink",
    },
    {
      key: "eq",
      icon: <HeartHandshake className="w-4 h-4" />,
      title: t.eqTitle,
      desc: t.eqJourneyDesc,
      href: eqCount > 0 ? "/report/eq/latest" : "/assessment/eq",
      done: eqCount > 0,
      accent: "cyan",
    },
    {
      key: "capability",
      icon: <Ruler className="w-4 h-4" />,
      title: t.capabilityTitle,
      desc: t.capabilityJourneyDesc,
      href: capabilityCount > 0 ? "/report/capability/latest" : "/assessment/capability",
      done: capabilityCount > 0,
      accent: "rose",
    },
    {
      key: "cognitive",
      icon: <Zap className="w-4 h-4" />,
      title: t.cogTitle,
      desc: t.cogJourneyDesc,
      href: cogScore !== null ? "/report/cognitive/latest" : "/assessment/cognitive",
      done: cogCount > 0,
      accent: "amber",
    },
  ];
  const activeIndex = steps.findIndex((s) => !s.done);

  const stepAccent: Record<string, { border: string; iconBg: string; text: string; chip: string }> = {
    indigo: {
      border: "border-indigo-500/25",
      iconBg: "bg-indigo-500/15 text-indigo-400",
      text: "text-indigo-400 hover:text-indigo-300",
      chip: "text-indigo-400 border-indigo-500/20 bg-indigo-500/10",
    },
    emerald: {
      border: "border-emerald-500/25",
      iconBg: "bg-emerald-500/15 text-emerald-400",
      text: "text-emerald-400 hover:text-emerald-300",
      chip: "text-emerald-400 border-emerald-500/20 bg-emerald-500/10",
    },
    amber: {
      border: "border-amber-500/25",
      iconBg: "bg-amber-500/15 text-amber-400",
      text: "text-amber-400 hover:text-amber-300",
      chip: "text-amber-400 border-amber-500/20 bg-amber-500/10",
    },
    pink: {
      border: "border-pink-500/25",
      iconBg: "bg-pink-500/15 text-pink-400",
      text: "text-pink-400 hover:text-pink-300",
      chip: "text-pink-400 border-pink-500/20 bg-pink-500/10",
    },
    cyan: {
      border: "border-cyan-500/25",
      iconBg: "bg-cyan-500/15 text-cyan-400",
      text: "text-cyan-400 hover:text-cyan-300",
      chip: "text-cyan-400 border-cyan-500/20 bg-cyan-500/10",
    },
    rose: {
      border: "border-rose-500/25",
      iconBg: "bg-rose-500/15 text-rose-400",
      text: "text-rose-400 hover:text-rose-300",
      chip: "text-rose-400 border-rose-500/20 bg-rose-500/10",
    },
  };

  function getLevel(pct: number) {
    if (pct >= 80) return { l: t.levelHigh, c: "text-emerald-400" };
    if (pct >= 55) return { l: t.levelAbove, c: "text-blue-400" };
    if (pct >= 35) return { l: t.levelAverage, c: "text-amber-400" };
    if (pct >= 20) return { l: t.levelBelow, c: "text-orange-400" };
    return { l: t.levelLow, c: "text-red-400" };
  }

  const countLabel = (n: number) => (n > 1 ? " - " + n + t.assessmentsSuffix : n === 1 ? t.oneAssessment : "");

  async function deleteAccount() {
    if (!window.confirm(t.deleteConfirm)) return;
    await fetch("/api/user", { method: "DELETE" });
    router.push("/");
    router.refresh();
  }

  return (
    <div className="min-h-screen bg-navy-950 text-white">
      <AppHeader userName={profile.user.name} showUser />
      <main className="max-w-6xl mx-auto px-6 py-8 animate-fade-in">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <h1 className="text-2xl font-semibold tracking-tight">{t.greeting.replace("{name}", profile.user.name)}</h1>
              {profile.plan === "pro" && <span className="text-[10px] px-2 py-0.5 rounded-full bg-pink-500/15 text-pink-400 border border-pink-500/25 font-semibold">{t.proBadge}</span>}
            </div>
            <p className="text-sm text-slate-400">{t.profileTitle}{remaining === 0 ? " · " + t.allComplete : " · " + remaining + t.remaining}</p>
          </div>
          <div className="flex items-center gap-3 rounded-lg bg-navy-900/70 border border-navy-800/50 px-4 py-2.5">
            <span className="flex items-center gap-1.5 text-xs text-slate-300"><Sparkles className="w-3.5 h-3.5 text-indigo-400" />{totalCompleted}/6</span>
            <div className="w-28 h-1.5 bg-navy-850/60 rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-indigo-500 to-indigo-400 rounded-full transition-all duration-700" style={{ width: ((totalCompleted / 6) * 100) + "%" }} />
            </div>
            {totalCompleted === 6 && <span className="text-[10px] text-emerald-400">{t.profileCompleteTag}</span>}
          </div>
        </div>

        <section className="mb-8">
          <Link href="/profile" className="flex flex-wrap items-center justify-between gap-4 p-5 rounded-xl border border-indigo-500/25 bg-gradient-to-r from-indigo-500/10 via-cyan-500/5 to-emerald-500/10 hover:border-indigo-500/40 transition-colors">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-indigo-500/15 text-indigo-400 flex items-center justify-center"><LayoutDashboard className="w-5 h-5" /></div>
              <div>
                <h3 className="text-sm font-semibold">{t.profileOverviewTitle}</h3>
                <p className="text-xs text-slate-400 mt-0.5">{t.profileOverviewDesc}</p>
              </div>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-md bg-indigo-500 text-white font-semibold">{t.profileOverviewCta}<ArrowRight className="w-3.5 h-3.5" /></span>
          </Link>
        </section>

        {profile.plan !== "pro" && totalCompleted > 0 && (
          <div className="mb-8"><ProUpsellBanner /></div>
        )}

        <section className="mb-8">
          {totalCompleted === 6 ? (
            <Link href="/report/integrated" className="flex flex-wrap items-center justify-between gap-4 p-5 rounded-xl border bg-gradient-to-r from-indigo-500/15 via-emerald-500/10 to-amber-500/10 border-indigo-500/25 hover:border-indigo-500/40 transition-colors">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-indigo-500/15 text-indigo-400 flex items-center justify-center"><Sparkles className="w-5 h-5" /></div>
                <div>
                  <h3 className="text-sm font-semibold">{t.integratedTitle}</h3>
                  <p className="text-xs text-slate-400 mt-0.5">{t.integratedDesc}</p>
                </div>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-md bg-indigo-500 text-white font-semibold">{t.integratedCta}<ArrowRight className="w-3.5 h-3.5" /></span>
            </Link>
          ) : (
            <div className="flex flex-wrap items-center justify-between gap-4 p-5 rounded-xl border border-navy-800/50 bg-navy-900/50">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-navy-800 text-slate-500 flex items-center justify-center"><Sparkles className="w-5 h-5" /></div>
                <div>
                  <h3 className="text-sm font-semibold text-slate-300">{t.integratedTitle}</h3>
                  <p className="text-xs text-slate-500 mt-0.5">{t.integratedLocked}</p>
                </div>
              </div>
              <span className="text-[10px] text-slate-600">{totalCompleted}/6</span>
            </div>
          )}
        </section>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          <Link href="/report/talent" className="flex flex-wrap items-center justify-between gap-4 p-5 rounded-xl border border-emerald-500/25 bg-gradient-to-r from-emerald-500/10 via-cyan-500/5 to-indigo-500/10 hover:border-emerald-500/40 transition-colors">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-emerald-500/15 text-emerald-400 flex items-center justify-center"><Briefcase className="w-5 h-5" /></div>
              <div>
                <h3 className="text-sm font-semibold">{t.talentTitle}</h3>
                <p className="text-xs text-slate-400 mt-0.5">{t.talentDesc}</p>
              </div>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-md bg-emerald-500 text-white font-semibold">{t.talentCta}<ArrowRight className="w-3.5 h-3.5" /></span>
          </Link>
          <Link href="/growth" className="flex flex-wrap items-center justify-between gap-4 p-5 rounded-xl border border-cyan-500/25 bg-gradient-to-r from-cyan-500/10 via-emerald-500/5 to-emerald-500/10 hover:border-cyan-500/40 transition-colors">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-cyan-500/15 text-cyan-400 flex items-center justify-center"><TrendingUp className="w-5 h-5" /></div>
              <div>
                <h3 className="text-sm font-semibold">{t.growthTitle}</h3>
                <p className="text-xs text-slate-400 mt-0.5">{t.growthDesc}</p>
              </div>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-md bg-cyan-500 text-white font-semibold">{t.growthCta}<ArrowRight className="w-3.5 h-3.5" /></span>
          </Link>
        </section>

        <section className="mb-8">
          <Link href={mbtiCount > 0 ? "/report/mbti/latest" : "/assessment/mbti"} className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-xl border border-purple-500/25 bg-purple-500/5 hover:border-purple-500/40 transition-colors">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-purple-500/15 text-purple-400 flex items-center justify-center"><Puzzle className="w-4 h-4" /></div>
              <div>
                <h3 className="text-sm font-semibold">{t.mbtiTitle}</h3>
                <p className="text-xs text-slate-400 mt-0.5">{t.mbtiDesc}</p>
              </div>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-md bg-purple-500 text-white font-semibold">{mbtiCount > 0 ? t.mbtiCtaDone : t.mbtiCtaStart}<ArrowRight className="w-3.5 h-3.5" /></span>
          </Link>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-10">
          {steps.map((step, i) => {
            const state = step.done ? "done" : i === activeIndex ? "active" : "locked";
            const accent = stepAccent[step.accent];
            return (
              <div key={step.key} className={"p-4 rounded-xl border transition-colors " + (state === "active" ? accent.border + " bg-navy-900/80" : "border-navy-800/50 bg-navy-900/50")}>
                <div className="flex items-start justify-between mb-4">
                  <div className={"w-9 h-9 rounded-lg flex items-center justify-center " + accent.iconBg}>{step.icon}</div>
                  <span className={"text-[10px] px-2 py-0.5 rounded-full border font-medium " + (state === "done" ? "text-emerald-400 border-emerald-500/20 bg-emerald-500/10" : state === "active" ? accent.chip : "text-slate-500 border-slate-700 bg-navy-850/50")}>
                    {state === "done" ? t.complete : state === "active" ? t.nextStep : t.lockedStep}
                  </span>
                </div>
                <p className="text-[10px] text-slate-500 mb-1">{t.stepLabel.replace("{n}", String(i + 1))}</p>
                <h3 className="text-sm font-semibold mb-1">{step.title}</h3>
                <p className="text-xs text-slate-500 leading-relaxed mb-4">{step.desc}</p>
                <Link href={step.href} className={"inline-flex items-center gap-1.5 text-xs font-semibold " + accent.text}>
                  {state === "done" ? <><FileText className="w-3.5 h-3.5" />{t.report}</> : <><ArrowRight className="w-3.5 h-3.5" />{t.start}</>}
                </Link>
              </div>
            );
          })}
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-navy-900/80 border border-navy-800/50 rounded-xl p-6 hover:border-navy-700/50 transition-colors">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-indigo-500/15 text-indigo-400 flex items-center justify-center"><UserRound className="w-4 h-4" /></div>
                  <div>
                    <h2 className="text-sm font-semibold tracking-wide">{t.bfTitle}</h2>
                    <p className="text-xs text-slate-400 mt-0.5">OCEAN Model{countLabel(bfCount)}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  {bigFive ? <>
                    <Link href="/report/big-five/latest" className="flex items-center gap-1.5 text-xs text-indigo-400 hover:text-indigo-300"><FileText className="w-3.5 h-3.5" />{t.report}</Link>
                    <Link href="/report/big-five/history" className="flex items-center gap-1.5 text-xs text-indigo-400/70 hover:text-indigo-300"><History className="w-3.5 h-3.5" />{t.history}</Link>
                    <Link href="/assessment/big-five" className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-md bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 hover:bg-indigo-500/20 transition-colors"><RotateCcw className="w-3.5 h-3.5" />{t.retake}</Link>
                  </> : <Link href="/assessment/big-five" className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-md bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 hover:bg-indigo-500/20 transition-colors"><ArrowRight className="w-3.5 h-3.5" />{t.take}</Link>}
                </div>
              </div>
              {bigFive ? (
                <div className="space-y-4">
                  {bfOrder.map(dim => {
                    const raw = bigFive[dim];
                    const score = dim === "neuroticism" ? 6 - raw : raw;
                    const pct = Math.round(score * 20);
                    const level = getLevel(pct);
                    return (
                      <div key={dim} className="group">
                        <div className="flex items-center justify-between mb-1.5">
                          <div className="flex items-center gap-2">
                            <div className="w-2 h-2 rounded-full" style={{ backgroundColor: bfColors[dim] }} />
                            <span className="text-xs font-medium text-slate-200">{bfLabels[dim]}</span>
                          </div>
                          <span className={"text-xs font-mono " + level.c}>{pct}% <span className="opacity-70">{level.l}</span></span>
                        </div>
                        <div className="h-2 bg-navy-850/50 rounded-full overflow-hidden">
                          <div className="h-full rounded-full transition-all duration-700 ease-out" style={{ width: pct + "%", backgroundColor: bfColors[dim] }} />
                        </div>
                      </div>
                    );
                  })}
                  <p className="text-xs text-slate-500 mt-4 flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />{t.completedOn} {new Date(bigFive.completedAt).toLocaleDateString()}</p>
                </div>
              ) : (
                <div className="py-10 text-center text-slate-500 text-sm">{t.bfEmpty}</div>
              )}
            </div>

            <div className="bg-navy-900/80 border border-navy-800/50 rounded-xl p-6 hover:border-navy-700/50 transition-colors">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-amber-500/15 text-amber-400 flex items-center justify-center"><Gauge className="w-4 h-4" /></div>
                  <div>
                    <h2 className="text-sm font-semibold tracking-wide">{t.cogTitle}</h2>
                    <p className="text-xs text-slate-400 mt-0.5">{t.cogSub}{countLabel(cogCount)}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  {cogScore !== null ? <>
                    <Link href="/report/cognitive/latest" className="flex items-center gap-1.5 text-xs text-amber-400 hover:text-amber-300"><FileText className="w-3.5 h-3.5" />{t.report}</Link>
                    <Link href="/report/cognitive/history" className="flex items-center gap-1.5 text-xs text-amber-400/70 hover:text-amber-300"><History className="w-3.5 h-3.5" />{t.history}</Link>
                    <Link href="/assessment/cognitive" className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-md bg-amber-500/10 text-amber-400 border border-amber-500/20 hover:bg-amber-500/20 transition-colors"><RotateCcw className="w-3.5 h-3.5" />{t.retake}</Link>
                  </> : <Link href="/assessment/cognitive" className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-md bg-amber-500/10 text-amber-400 border border-amber-500/20 hover:bg-amber-500/20 transition-colors"><ArrowRight className="w-3.5 h-3.5" />{t.take}</Link>}
                </div>
              </div>
              {cogScore !== null ? (
                <div className="flex items-center gap-6">
                  <div className="text-center">
                    <p className="text-4xl font-bold text-amber-400">{cogScore}%</p>
                    <p className="text-[10px] text-slate-400 mt-1">{t.overall}</p>
                  </div>
                  <div className="flex-1">
                    <div className="h-3 bg-navy-850/50 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-amber-500 to-amber-400 rounded-full" style={{ width: cogScore + "%" }} />
                    </div>
                  </div>
                </div>
              ) : (
                <div className="py-8 text-center text-slate-500 text-sm">{t.cogEmpty}</div>
              )}
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-navy-900/80 border border-navy-800/50 rounded-xl p-5">
              <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-4">{t.profileStatus}</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-slate-400">{t.assessments}</span>
                  <span className="text-xs font-mono text-slate-200">{totalCompleted}/6</span>
                </div>
                <div className="h-2 bg-navy-850/50 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-indigo-500 to-indigo-400 rounded-full transition-all duration-700" style={{ width: ((totalCompleted / 6) * 100) + "%" }} />
                </div>
                {totalCompleted === 6 && <p className="text-[10px] text-emerald-400">{t.profileCompleteTag}</p>}
              </div>
            </div>

            <div className="bg-navy-900/80 border border-navy-800/50 rounded-xl p-5">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-emerald-500/15 text-emerald-400 flex items-center justify-center"><Brain className="w-4 h-4" /></div>
                  <div>
                    <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">{t.miTitle}</h3>
                    {miCount > 0 && <p className="text-[10px] text-slate-500 mt-0.5">{miCount} {t.assessmentsSuffix.trim()}</p>}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {mi ? <>
                    <Link href="/report/multiple-intelligence/latest" className="flex items-center gap-1 text-xs text-emerald-400 hover:text-emerald-300"><FileText className="w-3 h-3" />{t.view}</Link>
                    <Link href="/report/multiple-intelligence/history" className="flex items-center gap-1 text-xs text-emerald-400/70 hover:text-emerald-300"><History className="w-3 h-3" />{t.history}</Link>
                    <Link href="/assessment/multiple-intelligence" className="text-xs px-2 py-1 rounded-md bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 hover:bg-emerald-500/20 transition-colors">{t.retake}</Link>
                  </> : <Link href="/assessment/multiple-intelligence" className="flex items-center gap-1 text-xs px-2 py-1 rounded-md bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 hover:bg-emerald-500/20 transition-colors"><ArrowRight className="w-3 h-3" />{t.take}</Link>}
                </div>
              </div>
              {mi ? (
                <div className="space-y-2">
                  {miOrder.map(dim => {
                    const score = mi[dim];
                    const pct = Math.round(score * 20);
                    return (
                      <div key={dim} className="flex items-center gap-2">
                        <span className="text-xs text-slate-400 w-20 truncate">{miLabels[dim]}</span>
                        <div className="flex-1 h-1.5 bg-navy-850/50 rounded-full overflow-hidden">
                          <div className="h-full bg-emerald-500 rounded-full transition-all duration-500" style={{ width: pct + "%" }} />
                        </div>
                        <span className="text-[10px] font-mono text-slate-500 w-7 text-right">{pct}%</span>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <p className="text-xs text-slate-500 py-4 text-center">{t.miEmpty}</p>
              )}
            </div>

            {profile.plan !== "pro" && (
              <div className="bg-navy-900/80 border border-pink-500/20 rounded-xl p-5">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-8 h-8 rounded-lg bg-pink-500/15 text-pink-400 flex items-center justify-center"><Crown className="w-4 h-4" /></div>
                  <h3 className="text-xs font-semibold text-pink-400">{t.upgradeTitle}</h3>
                </div>
                <p className="text-xs text-slate-400 mb-4">{t.upgradeDesc}</p>
                <Link href="/pricing" className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-md bg-pink-500 text-white font-semibold hover:bg-pink-400 transition-colors">{t.upgradeCta}<ArrowRight className="w-3.5 h-3.5" /></Link>
              </div>
            )}

            <div className="bg-navy-900/80 border border-navy-800/50 rounded-xl p-5">
              <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-4">{t.privacyTitle}</h3>
              <div className="flex flex-wrap gap-2">
                <Link href="/api/user/export" className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-md bg-slate-500/10 text-slate-300 border border-slate-500/20 hover:bg-slate-500/20 transition-colors"><Download className="w-3.5 h-3.5" />{t.exportData}</Link>
                <button onClick={deleteAccount} className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-md bg-red-500/10 text-red-400 border border-red-500/20 hover:bg-red-500/20 transition-colors"><Trash2 className="w-3.5 h-3.5" />{t.deleteAccount}</button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
