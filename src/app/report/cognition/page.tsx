"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import AppHeader from "@/components/app-header";
import ReportActionPanel, { ReportAction } from "@/components/report-action-panel";
import ProLockedPanel from "@/components/pro-locked-panel";
import { useI18n, useLang } from "@/lib/i18n";
import { RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, ResponsiveContainer, Tooltip } from "recharts";
import { ArrowDownRight, ArrowRight, ArrowUpRight, Brain, Gauge, Minus } from "lucide-react";

interface CognitionData {
  overallScore: number | null;
  dimensions: Array<{ key: string; labelEn: string; labelZh: string; labelJa: string; score: number; sources: string[] }>;
  metrics: Array<{ key: string; labelEn: string; labelZh: string; labelJa: string; score: number; previous: number | null; trend: number | null; percentile: number | null; sampleSize: number; confidence: number }>;
  available: number;
  sampleMin: number;
}

const zh = {
  back: "返回",
  title: "认知档案",
  subtitle: "把工作记忆、处理速度、任务切换、认知实验室、批判性思维和决策校准合成为一张认知能力图。",
  overall: "综合认知表现",
  confidence: "置信区间",
  sample: "平台样本",
  percentile: "常模百分位",
  trend: "趋势",
  empty: "还没有客观任务数据。完成至少一项客观测评后，这里会生成认知档案。",
  goLab: "去客观实验室",
  take: "查看模块",
  high: "优秀",
  medium: "良好",
  low: "待提升",
  levelTitle: "总体解读",
  trendUp: "上升",
  trendDown: "下降",
  trendFlat: "持平",
  noTrend: "首次",
  proLockedTitle: "Pro 专属：深度认知档案",
  proLockedDesc: "解锁趋势对比、平台常模、置信区间和专属下一步行动，让档案真正指导训练。",
  proLockedCta: "查看 Pro 方案",
};

const en: typeof zh = {
  back: "Back",
  title: "Cognitive Profile",
  subtitle: "Combine working memory, processing speed, task switching, cognitive lab, critical thinking, and decision calibration into one cognitive map.",
  overall: "Overall Cognition",
  confidence: "Confidence",
  sample: "Platform Samples",
  percentile: "Norm Percentile",
  trend: "Trend",
  empty: "No objective task data yet. Complete at least one objective assessment to generate your cognitive profile.",
  goLab: "Open Objective Lab",
  take: "View Module",
  high: "Strong",
  medium: "Developing",
  low: "Needs Practice",
  levelTitle: "Overall Interpretation",
  trendUp: "Up",
  trendDown: "Down",
  trendFlat: "Flat",
  noTrend: "First",
  proLockedTitle: "Pro: Deep Cognitive Profile",
  proLockedDesc: "Unlock trends, platform percentiles, confidence ranges, and tailored next actions that turn the profile into a training plan.",
  proLockedCta: "View Pro Plans",
};

const ja: typeof zh = {
  back: "戻る",
  title: "認知プロフィール",
  subtitle: "作業記憶、処理速度、タスク切替、認知ラボ、批判的思考、意思決定校正を1つの認知マップに統合します。",
  overall: "総合認知パフォーマンス",
  confidence: "信頼区間",
  sample: "プラットフォーム標本",
  percentile: "常模パーセンタイル",
  trend: "推移",
  empty: "客観タスクのデータがまだありません。少なくとも1つの客観評価を完了すると、ここに認知プロフィールが生成されます。",
  goLab: "客観ラボを開く",
  take: "モジュールを見る",
  high: "強い",
  medium: "発展中",
  low: "練習が必要",
  levelTitle: "全体解釈",
  trendUp: "上昇",
  trendDown: "下降",
  trendFlat: "横ばい",
  noTrend: "初回",
  proLockedTitle: "Pro限定：詳細な認知プロフィール",
  proLockedDesc: "推移、プラットフォーム常模、信頼区間、専用の次のアクションを解放し、プロフィールを訓練計画に変えます。",
  proLockedCta: "Proプランを見る",
};

const DIMENSION_DESC: Record<string, { en: string; zh: string; ja: string }> = {
  attention: { en: "Sustained attention and consistent responding.", zh: "持续注意与稳定作答。", ja: "持続的な注意力と安定した反応。" },
  memory: { en: "Updating and holding information in mind.", zh: "信息的更新与保持。", ja: "情報の更新と保持。" },
  speed: { en: "Fast and stable perceptual processing.", zh: "快速且稳定的知觉加工。", ja: "速く安定した知覚処理。" },
  flexibility: { en: "Shifting between rules efficiently.", zh: "在规则之间高效切换。", ja: "ルール間の効率的な切り替え。" },
  reasoning: { en: "Logical analysis and abstract inference.", zh: "逻辑分析与抽象推理。", ja: "論理的分析と抽象的な推論。" },
  judgment: { en: "Accurate confidence and calibrated decisions.", zh: "准确的信心与校准的决策。", ja: "正確な確信と校正された判断。" },
};

function defaultActions(lowKeys: string[]): ReportAction[] {
  const actions: Array<{ key: string; en: string; zh: string; ja: string }> = [
    { key: "attention", en: "Do 10 minutes of focused single-task work daily.", zh: "每天做 10 分钟不被打扰的单任务练习。", ja: "毎日10分、集中した単一タスク練習をする。" },
    { key: "memory", en: "Practice n-back for 10 minutes three times a week.", zh: "每周 3 次、每次 10 分钟 N-back 练习。", ja: "週3回、各10分のN-back練習をする。" },
    { key: "speed", en: "Use timed symbol search for 5 minutes before deep work.", zh: "深度工作前做 5 分钟限时符号搜索。", ja: "深い作業の前に5分間の記号探索を行う。" },
    { key: "flexibility", en: "Alternate two different task rules every 20 minutes.", zh: "每 20 分钟在两种不同规则间交替练习。", ja: "20分ごとに2つの異なるルールを交互に練習する。" },
    { key: "reasoning", en: "Solve 3 logic puzzles and explain each step.", zh: "每天解 3 道逻辑题并解释每一步。", ja: "毎日3問の論理パズルを解き、各ステップを説明する。" },
    { key: "judgment", en: "Estimate an outcome each day, then record the actual result.", zh: "每天先估计一个结果，再记录实际结果。", ja: "毎日結果を予測し、実際の結果を記録する。" },
  ];
  const picked = actions.filter((a) => lowKeys.includes(a.key)).slice(0, 3);
  const fallback = [
    { en: "Retake the objective tasks after 7 days to see a stable baseline.", zh: "7 天后重测客观任务，建立稳定基线。", ja: "7日後に客観タスクを再受験し、安定した基準値を確認する。" },
    { en: "Complete the remaining objective modules for a fuller profile.", zh: "完成更多客观模块，让档案更完整。", ja: "残りの客観モジュールを完了し、プロフィールを充実させる。" },
    { en: "Keep a weekly note on how focus affects your task performance.", zh: "每周记录专注状态对任务表现的影响。", ja: "集中力が課題成績に与える影響を毎週記録する。" },
  ];
  return (picked.length >= 3 ? picked : [...picked, ...fallback].slice(0, 3)).map((a) => ({ en: a.en, zh: a.zh, ja: a.ja }));
}

export default function CognitionReportPage() {
  const t = useI18n(zh, en, ja);
  const { lang } = useLang();
  const [data, setData] = useState<CognitionData | null>(null);
  const [isPro, setIsPro] = useState(false);

  useEffect(() => {
    fetch("/api/report/cognition").then((r) => r.json()).then(setData).catch(() => setData(null));
  }, []);

  useEffect(() => {
    fetch("/api/me").then((r) => r.json()).then((d) => setIsPro(d.plan === "pro" || d.isTrial === true)).catch(() => {});
  }, []);

  if (!data) {
    return <div className="min-h-screen bg-navy-950 flex items-center justify-center"><div className="w-5 h-5 border-2 border-cyan-500 border-t-transparent rounded-full animate-spin" /></div>;
  }

  const zhMode = lang === "zh";
  const label = (item: { labelEn: string; labelZh: string; labelJa: string }) => (zhMode ? item.labelZh : lang === "ja" ? item.labelJa : item.labelEn);
  const radarData = data.dimensions.map((d) => ({
    dimension: label(d),
    score: d.score,
  }));
  const lowKeys = data.dimensions.filter((d) => d.score < 60).map((d) => d.key);
  const overall = data.overallScore;
  const overallText = overall == null ? "" : overall >= 80 ? t.high : overall >= 60 ? t.medium : t.low;
  const meaning: ReportAction = {
    en: overall == null ? "Complete objective modules to unlock this interpretation." : `${overallText} overall. Your cognitive profile reflects current performance, which improves with rest, practice, and consistency.`,
    zh: overall == null ? "完成客观模块后解锁这份解读。" : `整体处于${overallText}区间。认知档案反映当前表现，会随休息、练习和稳定性提升。`,
    ja: overall == null ? "客観モジュールを完了すると解釈が表示されます。" : `全体は「${overallText}」の水準です。認知プロフィールは現在のパフォーマンスを反映し、休息・練習・一貫性によって向上します。`,
  };

  return (
    <div className="min-h-screen bg-navy-950 text-white">
      <AppHeader showUser backTo="/assessments" backLabel={t.back} />
      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8 animate-fade-in">
        <div className="mq-page-head">
          <div>
            <h1 className="text-2xl font-semibold">{t.title}</h1>
            <p>{t.subtitle}</p>
          </div>
          <Link href="/assessments" className="mq-ghost-btn px-3 py-2 text-xs">{t.goLab}<ArrowRight className="w-3.5 h-3.5" /></Link>
        </div>

        {data.available === 0 ? (
          <div className="mq-surface rounded-xl p-10 text-center">
            <Brain className="w-10 h-10 text-slate-600 mx-auto mb-4" />
            <p className="text-sm text-slate-400 max-w-lg mx-auto">{t.empty}</p>
            <Link href="/assessments" className="mq-primary-btn px-5 py-2.5 mt-6">{t.goLab}<ArrowRight className="w-3.5 h-3.5" /></Link>
          </div>
        ) : (
          <>
            <section className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
              <div className="mq-surface mq-surface-rich rounded-xl p-5 lg:col-span-1">
                <div className="flex items-center gap-2 mb-2">
                  <Gauge className="w-4 h-4 text-cyan-400" />
                  <p className="text-xs text-slate-400">{t.overall}</p>
                </div>
                <p className="text-5xl font-bold text-cyan-300 mq-numeral mb-2">{overall ?? "—"}</p>
                <p className="text-xs text-slate-400">{overallText}</p>
                <div className="h-2 bg-navy-850/60 rounded-full overflow-hidden mt-4">
                  <div className="h-full bg-cyan-500 rounded-full" style={{ width: `${overall ?? 0}%` }} />
                </div>
              </div>
              <div className="lg:col-span-2 mq-surface rounded-xl p-5">
                <div className="mq-section-head mb-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 shrink-0" />
                  <h2 className="text-sm font-semibold">{t.title}</h2>
                  <span className="mq-eyebrow">{data.available}/6</span>
                </div>
                <ResponsiveContainer width="100%" height={300}>
                  <RadarChart data={radarData} cx="50%" cy="50%" outerRadius="72%">
                    <PolarGrid stroke="#24252a" />
                    <PolarAngleAxis dataKey="dimension" tick={{ fill: "#9b9ca1", fontSize: 11 }} />
                    <PolarRadiusAxis domain={[0, 100]} tick={false} axisLine={false} />
                    <Radar name="score" dataKey="score" stroke="#22d3ee" fill="#22d3ee" fillOpacity={0.22} />
                    <Tooltip contentStyle={{ background: "#17181d", border: "1px solid rgba(255,255,255,0.12)", borderRadius: 10, fontSize: 12 }} />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
            </section>

            <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-8">
              {data.dimensions.map((d) => (
                <div key={d.key} className="mq-surface rounded-xl p-4">
                  <div className="flex items-center justify-between gap-3 mb-2">
                    <p className="text-xs font-semibold text-slate-200">{label(d)}</p>
                    <span className="text-xs font-semibold text-cyan-300 mq-numeral">{d.score}</span>
                  </div>
                  <div className="h-1.5 bg-navy-850/60 rounded-full overflow-hidden mb-3">
                    <div className="h-full bg-cyan-500 rounded-full" style={{ width: `${d.score}%` }} />
                  </div>
                  <p className="text-[10px] text-slate-500 leading-relaxed">{zhMode ? DIMENSION_DESC[d.key].zh : lang === "ja" ? DIMENSION_DESC[d.key].ja : DIMENSION_DESC[d.key].en}</p>
                </div>
              ))}
            </section>

            {isPro ? (
              <ReportActionPanel score={overall ?? 0} meaning={meaning} actions={defaultActions(lowKeys)} />
            ) : (
              <ProLockedPanel title={t.proLockedTitle} desc={t.proLockedDesc} cta={t.proLockedCta} />
            )}

            {isPro && <section className="mb-8">
              <div className="mq-section-head mb-3">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 shrink-0" />
                <h2 className="text-sm font-semibold">{t.trend}</h2>
                <span className="mq-eyebrow">{t.sample} {data.sampleMin}+</span>
              </div>
              <div className="space-y-2">
                {data.metrics.map((m) => (
                  <div key={m.key} className="mq-surface rounded-xl px-4 py-3 flex flex-wrap items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-slate-200">{label(m)}</p>
                      <p className="text-[10px] text-slate-500 mt-0.5">{t.confidence} ±{m.confidence} · {t.percentile} {m.percentile != null ? `${m.percentile}%` : "—"}</p>
                    </div>
                    <div className="flex items-center gap-4 shrink-0">
                      {m.trend == null ? (
                        <span className="text-[10px] text-slate-500">{t.noTrend}</span>
                      ) : m.trend > 0 ? (
                        <span className="inline-flex items-center gap-1 text-[10px] text-emerald-400"><ArrowUpRight className="w-3.5 h-3.5" />{m.trend > 0 ? `+${m.trend}` : m.trend} {t.trendUp}</span>
                      ) : m.trend < 0 ? (
                        <span className="inline-flex items-center gap-1 text-[10px] text-amber-400"><ArrowDownRight className="w-3.5 h-3.5" />{m.trend} {t.trendDown}</span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-[10px] text-slate-400"><Minus className="w-3.5 h-3.5" />{t.trendFlat}</span>
                      )}
                      <span className="text-sm font-semibold text-slate-100 mq-numeral">{m.score}</span>
                    </div>
                  </div>
                ))}
              </div>
            </section>}
          </>
        )}
      </main>
    </div>
  );
}
