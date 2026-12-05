"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import AppHeader from "@/components/app-header";
import PageSkeleton from "@/components/page-skeleton";
import { useI18n, useLang } from "@/lib/i18n";
import { funTypeLabel } from "@/lib/fun-labels";
import { resolveOverviewResponse } from "@/lib/assessment-overview-state";
import { ArrowRight, Brain, Compass, Gauge, GraduationCap, HeartHandshake, Landmark, Lightbulb, Puzzle, Ruler, Shuffle, Sparkles, Sprout, Sunrise, Target, TrendingUp, UserRound, Zap } from "lucide-react";

interface OverviewData {
  completion: { sixDone: number; mbtiDone: boolean };
  assessments: Array<{ key: string; labelEn: string; labelZh: string; labelJa: string; done: boolean; score: number; href: string }>;
  mbti: { type: string } | null;
  resilience: { done: boolean; growthMindset: number };
  lifestyle: { done: boolean; energyIndex: number };
  financial: { done: boolean; financialHealthIndex: number; bufferScore: number; cashflowScore: number; protectionScore: number; progressScore: number };
  decision: { done: boolean; decisionIndex: number };
  sjt: { done: boolean; overallScore: number };
  criticalThinking: { done: boolean; overallScore: number };
  disc: { done: boolean; dominant: string; d: number; i: number; s: number; c: number; balance: number };
  wellbeing: { done: boolean; wellbeingIndex: number };
  interpersonal: { done: boolean; empathyBalance: number };
  risk: { done: boolean; overallScore: number };
  cognitiveLab: { done: boolean; overallScore: number };
  nBack: { done: boolean; score: number };
  processingSpeed: { done: boolean; score: number };
  taskSwitching: { done: boolean; score: number };
  jungian: { done: boolean; dominant: string; secondary: string; blindSpot: string; functionOrder: string };
  chronotype: { done: boolean; score: number; type: string };
  brainDominance: { done: boolean; leftScore: number; rightScore: number; type: string };
  learningStyle: { done: boolean; visualScore: number; auditoryScore: number; kinestheticScore: number; type: string };
  characterStrengths: { done: boolean; top: Array<{ labelEn: string; labelZh: string; labelJa: string; score: number }> };
}

const zh = {
  back: "返回",
  title: "测评中心",
  sub: "所有测试按主线、实验室与档案分组，一个入口看进度。",
  mainTitle: "主线测评",
  labTitle: "客观实验室",
  cognitionCta: "查看认知档案",
  archiveTitle: "自我档案",
  funTitle: "趣味测试",
  chronotypeName: "昼夜节律类型",
  brainName: "左右脑优势",
  learningName: "感官学习风格",
  characterName: "品格优势",
  notDone: "未完成",
  report: "报告",
  start: "开始",
  view: "查看",
  doneLabel: "已完成",
  progress: "主线进度",
  criticalThinkingName: "批判性思维",
  discName: "工作风格",
  nBackName: "工作记忆 N-Back",
  processingSpeedName: "处理速度与一致性",
  taskSwitchingName: "任务切换",
  labName: "认知实验室",
  sjtName: "工作情境判断",
  jungianName: "荣格认知功能",
  mbtiName: "MBTI 偏好",
  resilienceArchiveName: "成长与韧性",
  lifestyleArchiveName: "精力与生活方式",
  financialArchiveName: "财务健康",
  wellbeingArchiveName: "压力与状态",
  interpersonalArchiveName: "人际与协作",
  riskArchiveName: "风险态度",
  recommendedTitle: "推荐路径",
  recommendedDesc: "按主线顺序完成，先做这一项。",
  nextMissing: "完成「{label}」",
  allCoreDone: "主线已全部完成，查看综合报告",
  loadError: "暂时无法加载测评进度。",
  retry: "重新加载",
};

const en: typeof zh = {
  back: "Back",
  title: "Assessment Center",
  sub: "All tests grouped by core journey, objective lab, and self profiles.",
  mainTitle: "Core Assessments",
  labTitle: "Objective Lab",
  cognitionCta: "View Cognitive Profile",
  archiveTitle: "Self Profiles",
  funTitle: "Fun Tests",
  chronotypeName: "Chronotype",
  brainName: "Brain Dominance",
  learningName: "Sensory Learning",
  characterName: "Character Strengths",
  notDone: "Not taken",
  report: "Report",
  start: "Start",
  view: "View",
  doneLabel: "Done",
  progress: "Core progress",
  criticalThinkingName: "Critical Thinking",
  discName: "Work Style",
  nBackName: "Working Memory N-Back",
  processingSpeedName: "Processing Speed & Consistency",
  taskSwitchingName: "Task Switching",
  labName: "Cognitive Lab",
  sjtName: "Workplace SJT",
  jungianName: "Jungian Functions",
  mbtiName: "MBTI",
  resilienceArchiveName: "Growth & Resilience",
  lifestyleArchiveName: "Energy & Lifestyle",
  financialArchiveName: "Financial Health",
  wellbeingArchiveName: "Stress & Wellbeing",
  interpersonalArchiveName: "Interpersonal",
  riskArchiveName: "Risk Attitude",
  recommendedTitle: "Recommended Path",
  recommendedDesc: "Follow the core order and start with this one.",
  nextMissing: "Complete {label}",
  allCoreDone: "All core assessments done - view the integrated report",
  loadError: "Unable to load assessment progress.",
  retry: "Try again",
};

const ja: typeof zh = {
  back: "戻る",
  title: "テストセンター",
  sub: "すべてのテストをメイン・ラボ・セルフプロフィールに分類して一覧表示します。",
  mainTitle: "メインテスト",
  labTitle: "客観ラボ",
  cognitionCta: "認知プロフィールを見る",
  archiveTitle: "セルフプロフィール",
  funTitle: "お楽しみテスト",
  chronotypeName: "クロノタイプ",
  brainName: "右脳・左脳",
  learningName: "感覚学習スタイル",
  characterName: "品格の強み",
  notDone: "未受験",
  report: "レポート",
  start: "開始",
  view: "表示",
  doneLabel: "完了",
  progress: "メイン進捗",
  criticalThinkingName: "批判的思考",
  discName: "行動スタイル",
  nBackName: "作業記憶 N-Back",
  processingSpeedName: "処理速度と一貫性",
  taskSwitchingName: "タスク切替",
  labName: "認知ラボ",
  sjtName: "職場の状況判断",
  jungianName: "ユング認知機能",
  mbtiName: "MBTI選好",
  resilienceArchiveName: "成長とレジリエンス",
  lifestyleArchiveName: "エネルギーと生活",
  financialArchiveName: "ファイナンシャルヘルス",
  wellbeingArchiveName: "ストレスとウェルビーイング",
  interpersonalArchiveName: "対人と協働",
  riskArchiveName: "リスク態度",
  recommendedTitle: "おすすめルート",
  recommendedDesc: "メインの順番に沿って、まずこれから始めましょう。",
  nextMissing: "「{label}」を完了する",
  allCoreDone: "メインテスト完了 - 総合レポートを見る",
  loadError: "評価の進捗を読み込めませんでした。",
  retry: "再読み込み",
};

const pillarMeta: Record<string, { icon: React.ReactNode; accent: string }> = {
  bigFive: { icon: <UserRound className="w-4 h-4" />, accent: "text-indigo-400 bg-indigo-500/15" },
  multipleIntelligence: { icon: <Brain className="w-4 h-4" />, accent: "text-emerald-400 bg-emerald-500/15" },
  values: { icon: <Compass className="w-4 h-4" />, accent: "text-pink-400 bg-pink-500/15" },
  eq: { icon: <HeartHandshake className="w-4 h-4" />, accent: "text-cyan-400 bg-cyan-500/15" },
  capability: { icon: <Ruler className="w-4 h-4" />, accent: "text-rose-400 bg-rose-500/15" },
  cognitive: { icon: <Zap className="w-4 h-4" />, accent: "text-amber-400 bg-amber-500/15" },
};

const introHref: Record<string, string> = {
  bigFive: "/assessment/big-five",
  multipleIntelligence: "/assessment/multiple-intelligence",
  values: "/assessment/values",
  eq: "/assessment/eq",
  capability: "/assessment/capability",
  cognitive: "/assessment/cognitive",
};

export default function AssessmentsPage() {
  const router = useRouter();
  const t = useI18n(zh, en, ja);
  const { lang } = useLang();
  const [data, setData] = useState<OverviewData | null>(null);
  const [status, setStatus] = useState<"loading" | "error" | "ready">("loading");

  useEffect(() => {
    let cancelled = false;
    fetch("/api/profile/overview")
      .then(async (response) => {
        const nextStatus = resolveOverviewResponse(response.status, response.ok);
        if (nextStatus === "redirect") {
          router.push("/login");
          return null;
        }
        if (nextStatus === "retry") throw new Error("overview request failed");
        const payload = (await response.json()) as OverviewData;
        if (!payload?.completion || !Array.isArray(payload.assessments)) {
          throw new Error("overview payload is invalid");
        }
        return payload;
      })
      .then((payload) => {
        if (cancelled || !payload) return;
        setData(payload);
        setStatus("ready");
      })
      .catch(() => {
        if (!cancelled) setStatus("error");
      });
    return () => {
      cancelled = true;
    };
  }, [router]);

  if (status === "loading") {
    return <PageSkeleton backTo="/dashboard" backLabel={t.back} />;
  }

  if (status === "error" || !data) {
    return (
      <div className="min-h-screen bg-[var(--mq-bg)] text-[var(--mq-text)]">
        <AppHeader showUser backTo="/dashboard" backLabel={t.back} />
        <main className="mx-auto flex min-h-[60vh] max-w-xl items-center justify-center px-4">
          <div className="mq-surface w-full p-6 text-center">
            <p className="text-sm text-[var(--mq-muted)]">{t.loadError}</p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mq-primary-btn mt-5 px-5"
            >
              {t.retry}
            </button>
          </div>
        </main>
      </div>
    );
  }

  const lab = [
    { name: t.labName, done: data.cognitiveLab.done, score: data.cognitiveLab.overallScore, href: data.cognitiveLab.done ? "/report/cognitive-lab/latest" : "/assessment/cognitive-lab", accent: "text-cyan-400 bg-cyan-500/15", icon: <Brain className="w-4 h-4" /> },
    { name: t.report, done: data.decision.done, score: data.decision.decisionIndex, href: data.decision.done ? "/report/decision/latest" : "/assessment/decision", accent: "text-violet-400 bg-violet-500/15", icon: <Target className="w-4 h-4" /> },
    { name: t.sjtName, done: data.sjt.done, score: data.sjt.overallScore, href: data.sjt.done ? "/report/sjt/latest" : "/assessment/sjt", accent: "text-amber-400 bg-amber-500/15", icon: <Sparkles className="w-4 h-4" /> },
    { name: t.criticalThinkingName, done: data.criticalThinking.done, score: data.criticalThinking.overallScore, href: data.criticalThinking.done ? "/report/critical-thinking/latest" : "/assessment/critical-thinking", accent: "text-indigo-400 bg-indigo-500/15", icon: <Lightbulb className="w-4 h-4" /> },
    { name: t.nBackName, done: data.nBack.done, score: data.nBack.score, href: data.nBack.done ? "/report/n-back/latest" : "/assessment/n-back", accent: "text-cyan-400 bg-cyan-500/15", icon: <Brain className="w-4 h-4" /> },
    { name: t.processingSpeedName, done: data.processingSpeed.done, score: data.processingSpeed.score, href: data.processingSpeed.done ? "/report/processing-speed/latest" : "/assessment/processing-speed", accent: "text-teal-400 bg-teal-500/15", icon: <Gauge className="w-4 h-4" /> },
    { name: t.taskSwitchingName, done: data.taskSwitching.done, score: data.taskSwitching.score, href: data.taskSwitching.done ? "/report/task-switching/latest" : "/assessment/task-switching", accent: "text-violet-400 bg-violet-500/15", icon: <Shuffle className="w-4 h-4" /> },
  ];
  const archives = [
    { name: t.mbtiName, done: Boolean(data.mbti), score: 0, href: data.mbti ? "/report/mbti/latest" : "/assessment/mbti", accent: "text-purple-400 bg-purple-500/15", icon: <Puzzle className="w-4 h-4" /> },
    { name: t.resilienceArchiveName, done: data.resilience.done, score: Math.round((data.resilience.growthMindset || 3) * 20), href: data.resilience.done ? "/report/resilience/latest" : "/assessment/resilience", accent: "text-emerald-400 bg-emerald-500/15", icon: <Sprout className="w-4 h-4" /> },
    { name: t.lifestyleArchiveName, done: data.lifestyle.done, score: data.lifestyle.energyIndex, metric: data.lifestyle.done ? String(Math.round(data.lifestyle.energyIndex)) : "", href: data.lifestyle.done ? "/report/lifestyle/latest" : "/assessment/lifestyle", accent: "text-sky-400 bg-sky-500/15", icon: <Gauge className="w-4 h-4" /> },
    { name: t.financialArchiveName, done: data.financial.done, score: data.financial.financialHealthIndex, metric: data.financial.done ? String(Math.round(data.financial.financialHealthIndex)) : "", href: data.financial.done ? "/report/financial/latest" : "/assessment/financial", accent: "text-emerald-400 bg-emerald-500/15", icon: <Landmark className="w-4 h-4" /> },
    { name: t.wellbeingArchiveName, done: data.wellbeing.done, score: data.wellbeing.wellbeingIndex, metric: data.wellbeing.done ? String(Math.round(data.wellbeing.wellbeingIndex)) : "", href: data.wellbeing.done ? "/report/wellbeing/latest" : "/assessment/wellbeing", accent: "text-rose-400 bg-rose-500/15", icon: <HeartHandshake className="w-4 h-4" /> },
    { name: t.interpersonalArchiveName, done: data.interpersonal.done, score: data.interpersonal.empathyBalance, href: data.interpersonal.done ? "/report/interpersonal/latest" : "/assessment/interpersonal", accent: "text-teal-400 bg-teal-500/15", icon: <UserRound className="w-4 h-4" /> },
    { name: t.riskArchiveName, done: data.risk.done, score: data.risk.overallScore, href: data.risk.done ? "/report/risk/latest" : "/assessment/risk", accent: "text-orange-400 bg-orange-500/15", icon: <Target className="w-4 h-4" /> },
    { name: t.discName, done: data.disc.done, score: data.disc.d ? data.disc.d : 0, metric: data.disc.done ? data.disc.dominant : "", href: data.disc.done ? "/report/disc/latest" : "/assessment/disc", accent: "text-rose-400 bg-rose-500/15", icon: <Target className="w-4 h-4" /> },
    { name: t.characterName, done: data.characterStrengths.done, score: data.characterStrengths.top[0]?.score || 0, metric: data.characterStrengths.done ? (lang === "zh" ? data.characterStrengths.top[0]?.labelZh : lang === "ja" ? data.characterStrengths.top[0]?.labelJa : data.characterStrengths.top[0]?.labelEn) : "", href: data.characterStrengths.done ? "/report/character-strengths/latest" : "/assessment/character-strengths", accent: "text-amber-400 bg-amber-500/15", icon: <Sparkles className="w-4 h-4" /> },
    { name: t.jungianName, done: data.jungian.done, score: 0, metric: data.jungian.done ? data.jungian.dominant : "", href: data.jungian.done ? "/report/jungian/latest" : "/assessment/jungian", accent: "text-violet-400 bg-violet-500/15", icon: <Brain className="w-4 h-4" /> },
  ];
  const funTests = [
    { name: t.chronotypeName, done: data.chronotype.done, score: data.chronotype.score, metric: funTypeLabel("chronotype", data.chronotype.type, lang), href: data.chronotype.done ? "/report/chronotype/latest" : "/assessment/chronotype", accent: "text-amber-400 bg-amber-500/15", icon: <Sunrise className="w-4 h-4" /> },
    { name: t.brainName, done: data.brainDominance.done, score: data.brainDominance.rightScore, metric: funTypeLabel("brain", data.brainDominance.type, lang), href: data.brainDominance.done ? "/report/brain-dominance/latest" : "/assessment/brain-dominance", accent: "text-purple-400 bg-purple-500/15", icon: <Brain className="w-4 h-4" /> },
    { name: t.learningName, done: data.learningStyle.done, score: data.learningStyle.visualScore, metric: funTypeLabel("learning", data.learningStyle.type, lang), href: data.learningStyle.done ? "/report/learning-style/latest" : "/assessment/learning-style", accent: "text-teal-400 bg-teal-500/15", icon: <GraduationCap className="w-4 h-4" /> },
  ];
  const labDone = [data.cognitiveLab.done, data.decision.done, data.sjt.done, data.criticalThinking.done, data.nBack.done, data.processingSpeed.done, data.taskSwitching.done].filter(Boolean).length;
  const funDone = [data.chronotype.done, data.brainDominance.done, data.learningStyle.done].filter(Boolean).length;
  const archiveDone = [Boolean(data.mbti), data.resilience.done, data.lifestyle.done, data.financial.done, data.wellbeing.done, data.interpersonal.done, data.risk.done, data.disc.done, data.characterStrengths.done, data.jungian.done].filter(Boolean).length;

  const card = (c: { name: string; done: boolean; score: number; metric?: string; href: string; accent: string; icon: React.ReactNode }) => (
    <Link key={c.name + c.href} href={c.done ? c.href : c.href + "/take"} className={"mq-surface mq-surface-hover mq-hover-glow rounded-2xl p-4 flex flex-col min-h-[168px] " + (c.done ? "" : "border-dashed")}>
      <div className="flex items-center gap-2 mb-3">
        <div className={"w-8 h-8 rounded-lg flex items-center justify-center " + c.accent}>{c.icon}</div>
        <p className="text-sm font-semibold truncate">{c.name}</p>
      </div>
      <p className={"text-lg font-bold mb-3 mt-auto break-words " + (c.done ? "text-slate-100" : "text-slate-600")}>{c.done ? (c.metric || (c.score ? Math.round(c.score) + (c.score <= 1 ? "" : "%") : t.doneLabel)) : t.notDone}</p>
      <span className="mq-card-status self-start" data-done={c.done}>{c.done ? t.view : t.start}<ArrowRight className="w-3 h-3" /></span>
    </Link>
  );

  const nextMissing = data.assessments.find((a) => !a.done);
  const corePct = (data.completion.sixDone / 6) * 100;
  const coreRing = corePct > 0
    ? `conic-gradient(from 220deg, #14b8a6 0%, #34d399 ${corePct}%, rgba(255,255,255,0.08) ${corePct}%)`
    : `conic-gradient(from 220deg, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0.08) 100%)`;
  const actionText = nextMissing
    ? t.nextMissing.replace("{label}", lang === "zh" ? nextMissing.labelZh : lang === "ja" ? (nextMissing.labelJa || nextMissing.labelEn) : nextMissing.labelEn)
    : t.allCoreDone;
  const actionHref = nextMissing ? `${introHref[nextMissing.key] || "/assessment"}/take` : "/report/integrated";

  return (
    <div className="min-h-screen bg-navy-950 text-white">
      <AppHeader showUser backTo="/dashboard" backLabel={t.back} />
      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
        <div className="mq-page-head">
          <div>
            <h1 className="text-2xl font-semibold mb-1">{t.title}</h1>
            <p className="text-sm text-slate-400">{t.sub}</p>
          </div>
          <span className="mq-badge bg-indigo-500/10 text-indigo-400 border-indigo-500/20">{t.progress} {data.completion.sixDone}/6</span>
        </div>

        <section className="mb-10 border-y border-[var(--mq-border)] py-7">
          <div className="flex flex-wrap items-center justify-between gap-5">
            <div className="min-w-0">
              <div className="flex items-center gap-2 mb-2">
                <Sparkles className="w-4 h-4 text-[var(--mq-primary)]" />
                <h2 className="text-sm font-semibold">{t.recommendedTitle}</h2>
              </div>
              <p className="mb-3 text-sm text-[var(--mq-muted)]">{t.recommendedDesc}</p>
              <p className="mq-display text-3xl leading-tight text-[var(--mq-text)] break-words">{actionText}</p>
            </div>
            <div className="flex items-center gap-4 shrink-0">
              <div className="relative h-14 w-14 rounded-full" style={{ background: coreRing }}>
                <div className="absolute flex items-center justify-center rounded-full bg-[var(--mq-bg)]" style={{ inset: 6 }}>
                  <span className="mq-numeral text-xs font-semibold text-slate-200">{data.completion.sixDone}<span className="text-[8px] text-slate-500 ml-0.5">/6</span></span>
                </div>
              </div>
              <Link href={actionHref} className="mq-primary-btn px-5 py-2.5">
                {nextMissing ? t.start : t.view}<ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </section>

        <section className="mb-12">
          <div className="mq-section-head"><span className="w-1.5 h-1.5 rounded-full bg-teal-400/80 shrink-0" /><TrendingUp className="w-4 h-4 text-indigo-400" /><h2 className="text-sm font-semibold">{t.mainTitle}</h2><span className="mq-eyebrow">{data.completion.sixDone}/6</span></div>
          <div className="border-t border-[var(--mq-border)]">
            {data.assessments.map((a, index) => {
              const meta = pillarMeta[a.key] || pillarMeta.bigFive;
              return (
                <Link key={a.key} href={a.done ? a.href : `${introHref[a.key]}/take`} className="group grid grid-cols-[36px_minmax(0,1fr)_auto] items-center gap-4 border-b border-[var(--mq-border)] px-1 py-5 transition-colors hover:bg-[var(--mq-surface-muted)]">
                  <span className="mq-numeral text-sm text-[var(--mq-muted)]">{String(index + 1).padStart(2, "0")}</span>
                  <span className="flex min-w-0 items-center gap-3">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-[var(--mq-border)] text-[var(--mq-primary)]">{meta.icon}</span>
                    <span className="min-w-0">
                      <span className="block text-base font-semibold text-[var(--mq-text)]">{lang === "zh" ? a.labelZh : lang === "ja" ? (a.labelJa || a.labelEn) : a.labelEn}</span>
                      <span className="mt-1 block text-xs text-[var(--mq-muted)]">{a.done ? `${Math.round(a.score)}%` : t.notDone}</span>
                    </span>
                  </span>
                  <span className="flex items-center gap-2 text-sm font-medium text-[var(--mq-muted)] group-hover:text-[var(--mq-text)]">
                    {a.done ? t.view : t.start}
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </Link>
              );
            })}
          </div>
        </section>

        <section className="mb-10">
          <div className="mq-section-head"><span className="w-1.5 h-1.5 rounded-full bg-teal-400/80 shrink-0" /><Target className="w-4 h-4 text-violet-400" /><h2 className="text-sm font-semibold">{t.labTitle}</h2><span className="mq-eyebrow">{labDone}/7</span><Link href="/report/cognition" className="mq-ghost-btn px-3 py-1.5 text-xs ml-auto">{t.cognitionCta}<ArrowRight className="w-3 h-3" /></Link></div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mq-stagger">{lab.map(card)}</div>
        </section>

        <section className="mb-10">
          <div className="mq-section-head"><span className="w-1.5 h-1.5 rounded-full bg-teal-400/80 shrink-0" /><Sunrise className="w-4 h-4 text-amber-400" /><h2 className="text-sm font-semibold">{t.funTitle}</h2><span className="mq-eyebrow">{funDone}/3</span></div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mq-stagger">{funTests.map(card)}</div>
        </section>

        <section>
          <div className="mq-section-head"><span className="w-1.5 h-1.5 rounded-full bg-teal-400/80 shrink-0" /><UserRound className="w-4 h-4 text-emerald-400" /><h2 className="text-sm font-semibold">{t.archiveTitle}</h2><span className="mq-eyebrow">{archiveDone}/10</span></div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mq-stagger">{archives.map(card)}</div>
        </section>
      </main>
    </div>
  );
}
