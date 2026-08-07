"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import AppHeader from "@/components/app-header";
import AssessmentInfoSection from "@/components/assessment-info-section";
import ReportActionPanel, { ReportAction } from "@/components/report-action-panel";
import ProLockedPanel from "@/components/pro-locked-panel";
import QualityWarning from "@/components/quality-warning";
import { JUNGIAN_INFO } from "@/lib/assessment-info";
import { jungianDimensions } from "@/lib/questions/jungian";
import { useI18n, useLang } from "@/lib/i18n";
import { RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, ResponsiveContainer } from "recharts";
import { Brain, History, Printer, RotateCcw } from "lucide-react";

interface JungianData {
  current: Record<string, number | string>;
  quality?: { valid: boolean; warnings: string[] } | null;
}

const zh = {
  dashboard: "返回",
  title: "荣格认知功能报告",
  subtitle: "八种认知功能 · 主导功能与盲点",
  print: "打印",
  history: "历史",
  retake: "重测",
  dominant: "主导功能",
  secondary: "辅助功能",
  blindSpot: "盲点功能",
  order: "功能排序",
  axis: "态度轴",
  introverted: "内倾",
  extraverted: "外倾",
  perceiving: "感知",
  judging: "判断",
  noAssessment: "未找到测评记录。",
  take: "去做荣格测试",
  quality: "作答质量提示",
  proLockedTitle: "Pro 专属：认知功能深度解读",
  proLockedDesc: "解锁功能排序解读、盲点训练方向与专属下一步行动，让荣格档案变成可执行的成长计划。",
  proLockedCta: "查看 Pro 方案",
};

const en: typeof zh = {
  dashboard: "Dashboard",
  title: "Jungian Cognitive Functions Report",
  subtitle: "Eight functions · dominant function and blind spot",
  print: "Print",
  history: "History",
  retake: "Retake",
  dominant: "Dominant",
  secondary: "Auxiliary",
  blindSpot: "Blind Spot",
  order: "Function Stack",
  axis: "Attitude Axis",
  introverted: "Introverted",
  extraverted: "Extraverted",
  perceiving: "Perceiving",
  judging: "Judging",
  noAssessment: "No assessment found.",
  take: "Take the Jungian test",
  quality: "Response Quality",
  proLockedTitle: "Pro: Deep Function Interpretation",
  proLockedDesc: "Unlock function-stack interpretation, blind-spot training direction, and tailored next actions that turn your Jungian profile into a plan.",
  proLockedCta: "View Pro Plans",
};

const ja: typeof zh = {
  dashboard: "ダッシュボード",
  title: "ユング認知機能レポート",
  subtitle: "8つの認知機能・主機能と盲点",
  print: "印刷",
  history: "履歴",
  retake: "再テスト",
  dominant: "主機能",
  secondary: "補助機能",
  blindSpot: "盲点機能",
  order: "機能スタック",
  axis: "態度軸",
  introverted: "内向",
  extraverted: "外向",
  perceiving: "知覚",
  judging: "判断",
  noAssessment: "評価記録が見つかりません。",
  take: "ユングテストを受ける",
  quality: "回答品質",
  proLockedTitle: "Pro限定：認知機能の詳細解釈",
  proLockedDesc: "機能スタックの解釈、盲点の訓練方針、専用の次のアクションを解放し、プロフィールを実行可能な計画にします。",
  proLockedCta: "Proプランを見る",
};

export default function JungianReport() {
  const t = useI18n(zh, en, ja);
  const { lang } = useLang();
  const [data, setData] = useState<JungianData | null>(null);
  const [isPro, setIsPro] = useState(false);

  useEffect(() => {
    fetch("/api/assessment/jungian/latest").then((r) => r.json()).then(setData).catch(() => setData({ current: {}, quality: null }));
  }, []);
  useEffect(() => {
    fetch("/api/me").then((r) => r.json()).then((d) => setIsPro(d.plan === "pro" || d.isTrial === true)).catch(() => {});
  }, []);

  if (!data) return <div className="min-h-screen bg-navy-950 flex items-center justify-center"><div className="w-5 h-5 border-2 border-violet-500 border-t-transparent rounded-full animate-spin" /></div>;
  if (!data.current || Object.keys(data.current).length === 0) {
    return <div className="min-h-screen bg-navy-950 text-white"><AppHeader showUser backTo="/dashboard" backLabel={t.dashboard} /><div className="flex items-center justify-center" style={{ minHeight: "calc(100vh - 56px)" }}><div className="text-center"><p className="text-slate-400 mb-4">{t.noAssessment}</p><Link href="/assessment/jungian" className="text-violet-400 hover:text-violet-300">{t.take}</Link></div></div></div>;
  }

  const c = data.current;
  const zhMode = lang === "zh";
  const dimLabel = (key: string) => {
    const d = jungianDimensions.find((x) => x.key === key);
    return d ? (zhMode ? d.labelZh : lang === "ja" ? d.labelJa : d.label) : key;
  };
  const radarData = jungianDimensions.map((d) => ({ dimension: dimLabel(d.key), score: Number(c[d.key]) || 0 }));
  const dominant = String(c.dominant || "");
  const secondary = String(c.secondary || "");
  const blindSpot = String(c.blindSpot || "");
  const order = String(c.functionOrder || "").split(",").filter(Boolean);
  const introverted = Number(c.introvertedScore) || 0;
  const extraverted = Number(c.extravertedScore) || 0;
  const perceiving = Number(c.perceivingScore) || 0;
  const judging = Number(c.judgingScore) || 0;
  const meaning: ReportAction = {
    en: `Your dominant function is ${dimLabel(dominant)}. Use it for work you enjoy, and train ${dimLabel(blindSpot)} as a conscious growth edge.`,
    zh: `你的主导功能是${dimLabel(dominant)}。把它用在擅长的工作上，并把${dimLabel(blindSpot)}作为有意识的成长方向。`,
    ja: `主機能は${dimLabel(dominant)}です。得意な仕事に活かし、${dimLabel(blindSpot)}を意識的な成長課題にしましょう。`,
  };
  const actions: ReportAction[] = [
    { en: `Use ${dimLabel(dominant)} in one real task this week.`, zh: `本周在一项真实任务中使用${dimLabel(dominant)}。`, ja: `今週、実際のタスクで${dimLabel(dominant)}を使う。` },
    { en: `Practice ${dimLabel(blindSpot)} for 10 minutes, three times this week.`, zh: `本周练习${dimLabel(blindSpot)} 3 次，每次 10 分钟。`, ja: `今週、${dimLabel(blindSpot)}を週3回・各10分練習する。` },
    { en: "Retest after 14 days and compare the function stack.", zh: "14 天后重测并对比功能排序。", ja: "14日後に再テストし、機能スタックを比較する。" },
  ];

  return (
    <div className="min-h-screen bg-navy-950 text-white">
      <AppHeader showUser backTo="/dashboard" backLabel={t.dashboard} />
      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-8">
          <div><h1 className="text-2xl font-semibold mb-1">{t.title}</h1><p className="text-sm text-slate-400">{t.subtitle}</p></div>
          <div className="flex items-center gap-3">
            <button onClick={() => window.print()} className="no-print mq-ghost-btn px-3 py-1.5 text-xs"><Printer className="w-3.5 h-3.5" />{t.print}</button>
            <Link href="/report/jungian/history" className="mq-ghost-btn px-3 py-1.5 text-xs"><History className="w-3.5 h-3.5" />{t.history}</Link>
            <Link href="/assessment/jungian" className="mq-ghost-btn px-3 py-1.5 text-xs"><RotateCcw className="w-3.5 h-3.5" />{t.retake}</Link>
          </div>
        </div>

        {data.quality && data.quality.warnings.length > 0 && <QualityWarning warnings={data.quality.warnings} />}

        <section className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-8">
          <div className="mq-surface mq-surface-rich rounded-xl p-5">
            <div className="mq-section-head mb-2"><Brain className="w-4 h-4 text-violet-400" /><h2 className="text-sm font-semibold">{t.title}</h2></div>
            <ResponsiveContainer width="100%" height={320}>
              <RadarChart data={radarData} cx="50%" cy="50%" outerRadius="72%">
                <PolarGrid stroke="#24252a" />
                <PolarAngleAxis dataKey="dimension" tick={{ fill: "#9b9ca1", fontSize: 11 }} />
                <PolarRadiusAxis domain={[0, 100]} tick={false} axisLine={false} />
                <Radar name="score" dataKey="score" stroke="#8b5cf6" fill="#8b5cf6" fillOpacity={0.22} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-4">
            <div className="mq-surface rounded-xl p-5">
              <p className="text-[10px] text-slate-500 mb-2">{t.dominant} / {t.secondary} / {t.blindSpot}</p>
              <div className="flex flex-wrap gap-2">
                <span className="mq-badge text-violet-300 border-violet-500/25 bg-violet-500/10">{dimLabel(dominant)}</span>
                <span className="mq-badge text-slate-200">{dimLabel(secondary)}</span>
                <span className="mq-badge text-slate-500">{t.blindSpot}: {dimLabel(blindSpot)}</span>
              </div>
              <p className="text-xs text-slate-400 mt-4 mb-2">{t.order}</p>
              <div className="flex flex-wrap gap-1.5">
                {order.map((key, i) => (
                  <span key={key} className="mq-numeral text-[10px] px-2 py-1 rounded-md bg-white/[0.04] border border-white/10 text-slate-300">{i + 1}. {dimLabel(key)}</span>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: t.introverted, value: introverted },
                { label: t.extraverted, value: extraverted },
                { label: t.perceiving, value: perceiving },
                { label: t.judging, value: judging },
              ].map((item) => (
                <div key={item.label} className="mq-surface rounded-xl p-4">
                  <p className="text-[10px] text-slate-500 mb-1">{item.label}</p>
                  <p className="text-xl font-semibold text-slate-100 mq-numeral">{item.value}</p>
                  <div className="h-1.5 bg-navy-850/60 rounded-full overflow-hidden mt-2"><div className="h-full bg-violet-500 rounded-full" style={{ width: `${item.value}%` }} /></div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {isPro ? (
          <ReportActionPanel score={Math.round((introverted + extraverted + perceiving + judging) / 4)} meaning={meaning} actions={actions} />
        ) : (
          <ProLockedPanel title={t.proLockedTitle} desc={t.proLockedDesc} cta={t.proLockedCta} />
        )}
        <AssessmentInfoSection info={JUNGIAN_INFO} />
      </main>
    </div>
  );
}
