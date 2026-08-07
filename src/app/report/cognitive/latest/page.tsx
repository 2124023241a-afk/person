"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import AppHeader from "@/components/app-header";
import { useAuth } from "@/components/providers";
import ProLockedPanel from "@/components/pro-locked-panel";
import ReportToc from "@/components/report-toc";
import AssessmentInfoSection from "@/components/assessment-info-section";
import ReportActionPanel from "@/components/report-action-panel";
import { COGNITIVE_INFO } from "@/lib/assessment-info";
import { showToast } from "@/lib/toast";
import { useI18n, useLang } from "@/lib/i18n";
import { CognitiveLatestData } from "@/lib/api-types";
import { translateWarning } from "@/lib/quality-zh";
import { translateWarningJa } from "@/lib/quality-ja";
import { ArrowRight, Copy, History, Printer, RotateCcw, Sparkles } from "lucide-react";

const zh = {
  dashboard: "返回",
  title: "认知能力报告",
  subtitle: "逻辑推理 + 工作记忆 + 加工速度",
  of: "第",
  print: "打印",
  copy: "复制成绩单",
  copied: "已复制",
  history: "历史",
  retake: "重测",
  retakeNow: "现在可以重测（Pro 无限重测）",
  retakeLater: "免费用户 {n} 天后可再次测试（Pro 无限重测）。",
  cognitiveEstimate: "认知估计",
  iqScale: "（类 IQ 量表）",
  typicalRange: "典型范围",
  betterThan: "表现优于 {p}% 的 {n} 位 MindQuest 用户",
  notEnough: "暂无量表对比数据",
  points: "分",
  overallScore: "总分",
  subtestBreakdown: "子测验明细",
  logic: "逻辑",
  memory: "记忆",
  memorySpan: "广度",
  speed: "速度",
  verbal: "语言推理",
  numerical: "数理推理",
  howToRead: "如何解读这个分数",
  howToReadBody: "类 IQ 估计值由简短筛查（24 道矩阵推理题、数字广度任务、24 道限时符号题、20 道语言推理题和 20 道数理推理题）推算而来，并按矩阵 25%、记忆 20%、速度 15%、语言 20%、数理 20% 加权。它是用于自我提升的粗略基准，不是临床标准 IQ 分数。练习、疲劳和专注度都会影响结果，请把它视为方向性参考。",
  analysis: "分析",
  logicHigh: "你的逻辑推理得分位于前四分之一，说明你有较强的分析和模式识别能力。",
  logicLow: "你的逻辑推理得分显示分析思维仍有提升空间。",
  logicMid: "你的逻辑推理处于平均水平。",
  memoryHigh: "你的工作记忆广度为 {span} 位数字，表现优秀。",
  memoryLow: "你的工作记忆可以通过练习提升。",
  memoryMid: "你的工作记忆处于正常范围。",
  speedHigh: "你的加工速度相当快。",
  speedLow: "加工速度可以通过规律练习来训练。",
  speedMid: "你的加工速度处于典型范围。",
  verbalHigh: "你的语言推理得分位于前四分之一，词汇与语义理解能力强。",
  verbalLow: "语言推理仍有提升空间，建议通过阅读与词汇练习加强。",
  verbalMid: "你的语言推理处于平均水平。",
  numericalHigh: "你的数理推理得分位于前四分之一，数列与数量关系判断准确。",
  numericalLow: "数理推理可以训练，建议每周做数列与算术练习。",
  numericalMid: "你的数理推理处于平均水平。",
  noAssessment: "未找到测评记录。",
  takeAssessment: "去做测评",
  copyPrompt: "复制以下成绩摘要：",
  copyFailed: "复制失败，请手动选择文字。",
  copyTitle: "MindQuest 认知能力成绩单",
  copyOverall: "总分",
  copyLogic: "推理",
  copyMemory: "记忆广度",
  copySpeed: "速度",
  copyEstimate: "认知估计",
  copyRange: "典型范围",
  copyPercentile: "表现优于 {p}% 的 MindQuest 用户",
  copyFooter: "—— 来自 MindQuest 认知能力测评（免费）",
  iqGifted: "优秀",
  iqAbove: "高于平均",
  iqAverage: "平均",
  iqBelow: "低于平均",
  iqLow: "较低",
  integratedBanner: "查看跨测评综合建议",
  qualityNotice: "作答质量提示",
  proLockedTitle: "Pro 专属：深度分析",
  proLockedDesc: "解锁推理、记忆与速度的逐项解读和针对性训练建议。",
  proLockedCta: "查看 Pro 方案",
};

const en: typeof zh = {
  dashboard: "Dashboard",
  title: "Cognitive Ability Report",
  subtitle: "Logical Reasoning + Working Memory + Processing Speed",
  of: "#",
  print: "Print",
  copy: "Copy Summary",
  copied: "Copied",
  history: "History",
  retake: "Retake",
  retakeNow: "You can retake now (Pro: unlimited retakes)",
  retakeLater: "Free users can retake in {n} days (Pro: unlimited retakes).",
  cognitiveEstimate: "Cognitive Estimate",
  iqScale: "(IQ-like scale)",
  typicalRange: "Typical range",
  betterThan: "Better than {p}% of {n} MindQuest users",
  notEnough: "Not enough comparative data yet",
  points: "points",
  overallScore: "Overall Score",
  subtestBreakdown: "Subtest Breakdown",
  logic: "Logic",
  memory: "Memory",
  memorySpan: "Span",
  speed: "Speed",
  verbal: "Verbal",
  numerical: "Numerical",
  howToRead: "How to read this score",
  howToReadBody: "The IQ-like estimate is projected from a short screening (24 matrix-reasoning items, a digit-span task, 24 timed symbol items, 20 verbal reasoning items, and 20 numerical reasoning items), weighted 25% matrix, 20% memory, 15% speed, 20% verbal, and 20% numerical. It is a rough personal benchmark for self-improvement, not a clinically standardized IQ score. Treat it as directional - practice, fatigue, and focus all affect results.",
  analysis: "Analysis",
  logicHigh: "Your logical reasoning scores in the top quartile, indicating strong analytical and pattern-recognition abilities.",
  logicLow: "Your logical reasoning scores suggest room for growth in analytical thinking.",
  logicMid: "Your logical reasoning is within the average range.",
  memoryHigh: "Your working memory span of {span} digits is excellent.",
  memoryLow: "Your working memory can be improved with practice.",
  memoryMid: "Your working memory is within the normal range.",
  speedHigh: "Your processing speed is notably fast.",
  speedLow: "Processing speed can be trained with regular practice.",
  speedMid: "Your processing speed is within the typical range.",
  verbalHigh: "Your verbal reasoning is in the top quartile, with strong vocabulary and semantic understanding.",
  verbalLow: "Verbal reasoning can improve with regular reading and vocabulary practice.",
  verbalMid: "Your verbal reasoning is within the average range.",
  numericalHigh: "Your numerical reasoning is in the top quartile, with accurate sequence and quantity judgments.",
  numericalLow: "Numerical reasoning is trainable - practice sequences and arithmetic weekly.",
  numericalMid: "Your numerical reasoning is within the average range.",
  noAssessment: "No cognitive assessment found.",
  takeAssessment: "Take the Assessment",
  copyPrompt: "Copy the summary below:",
  copyFailed: "Copy failed. Please select the text manually.",
  copyTitle: "MindQuest Cognitive Score Summary",
  copyOverall: "Overall",
  copyLogic: "Reasoning",
  copyMemory: "Memory span",
  copySpeed: "Speed",
  copyEstimate: "Cognitive estimate",
  copyRange: "Typical range",
  copyPercentile: "Better than {p}% of MindQuest users",
  copyFooter: "From the free MindQuest Cognitive Ability assessment",
  iqGifted: "Gifted",
  iqAbove: "Above Average",
  iqAverage: "Average",
  iqBelow: "Below Average",
  iqLow: "Low",
  integratedBanner: "View cross-assessment advice",
  qualityNotice: "Response Quality Notice",
  proLockedTitle: "Pro: Deep Analysis",
  proLockedDesc: "Unlock detailed reasoning, memory, and speed interpretations plus targeted training advice.",
  proLockedCta: "View Pro plans",
};

const ja: typeof zh = {
  dashboard: "ダッシュボード",
  title: "認知能力レポート",
  subtitle: "論理的推論 + 作業記憶 + 処理速度",
  of: "第",
  print: "印刷",
  copy: "スコアをコピー",
  copied: "コピーしました",
  history: "履歴",
  retake: "再受験",
  retakeNow: "今すぐ再受験できます（Pro：無制限）",
  retakeLater: "無料ユーザーは{n}日後に再受験できます（Pro：無制限）。",
  cognitiveEstimate: "認知推定値",
  iqScale: "（IQ換算スケール）",
  typicalRange: "典型的な範囲",
  betterThan: "{n}人のMindQuestユーザーの{p}%より高い成績",
  notEnough: "比較データがまだ十分ではありません",
  points: "ポイント",
  overallScore: "総合スコア",
  subtestBreakdown: "サブテストの内訳",
  logic: "論理",
  memory: "記憶",
  memorySpan: "スパン",
  speed: "速度",
  verbal: "言語",
  numerical: "数理",
  howToRead: "このスコアの読み方",
  howToReadBody: "IQ換算値は短いスクリーニング（マトリックス推理24問、桁スパン課題、制限時間付き記号課題24問、言語推理20問、数理推理20問）から推定され、マトリックス25%、記憶20%、速度15%、言語20%、数理20%で加重されます。自己向上のための大まかな個人基準であり、臨床的に標準化されたIQスコアではありません。練習・疲労・集中力が結果に影響するため、方向性のある参考値として扱ってください。",
  analysis: "分析",
  logicHigh: "あなたの論理的推論は上位四分位に入り、分析力とパターン認識が強いことを示します。",
  logicLow: "論理的推論は分析思考の成長余地を示しています。",
  logicMid: "論理的推論は平均的な範囲です。",
  memoryHigh: "あなたの作業記憶スパンは{span}桁で、非常に優れています。",
  memoryLow: "作業記憶は練習で改善できます。",
  memoryMid: "作業記憶は正常な範囲です。",
  speedHigh: "処理速度はかなり速いです。",
  speedLow: "処理速度は定期的な練習で鍛えられます。",
  speedMid: "処理速度は典型的な範囲です。",
  verbalHigh: "言語推理は上位四分位で、語彙力と意味理解が強いです。",
  verbalLow: "言語推理は定期的な読書と語彙練習で向上できます。",
  verbalMid: "言語推理は平均的な範囲です。",
  numericalHigh: "数理推理は上位四分位で、数列と数量判断が正確です。",
  numericalLow: "数理推理は訓練可能です。毎週、数列と算数の練習をしましょう。",
  numericalMid: "数理推理は平均的な範囲です。",
  noAssessment: "認知評価が見つかりませんでした。",
  takeAssessment: "評価を受ける",
  copyPrompt: "以下のサマリーをコピー：",
  copyFailed: "コピーに失敗しました。テキストを手動で選択してください。",
  copyTitle: "MindQuest認知スコアサマリー",
  copyOverall: "総合",
  copyLogic: "推理",
  copyMemory: "記憶スパン",
  copySpeed: "速度",
  copyEstimate: "認知推定値",
  copyRange: "典型的な範囲",
  copyPercentile: "MindQuestユーザーの{p}%より高い成績",
  copyFooter: "— MindQuest認知能力評価（無料）より",
  iqGifted: "優秀",
  iqAbove: "平均より高い",
  iqAverage: "平均",
  iqBelow: "平均より低い",
  iqLow: "低い",
  integratedBanner: "複合評価の総合アドバイスを見る",
  qualityNotice: "回答品質の注意",
  proLockedTitle: "Pro限定：詳細分析",
  proLockedDesc: "推理・記憶・速度の詳しい解釈と、的を絞ったトレーニングアドバイスを解除します。",
  proLockedCta: "Proプランを見る",
};

export default function CognitiveReport() {
  const t = useI18n(zh, en, ja);
  const zhMode = t === zh;
  const { lang } = useLang();
  const jaMode = lang === "ja";
  const { user } = useAuth();
  const isPro = user?.plan === "pro";
  const [data, setData] = useState<CognitiveLatestData | { error: string } | null>(null);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);

  function copySummary() {
    if (!data || "error" in data || !data.current) return;
    const c = data.current;
    const rangeText = data.iqRange ? data.iqRange[0] + "-" + data.iqRange[1] : "70-140";
    const summary = jaMode
      ? t.copyTitle + "\n" +
        t.copyOverall + "：" + (c.overallScore ?? 0) + "%（" + t.copyLogic + " " + (c.logicCorrect ?? 0) + "/" + (c.logicTotal ?? 0) + " · " + t.copyMemory + " " + (c.memorySpan ?? 0) + " · " + t.copySpeed + " " + (c.speedCorrect ?? 0) + "/" + (c.speedTotal ?? 0) + "）\n" +
        t.copyEstimate + "：" + (c.iqEstimate ?? 0) + "（" + t.copyRange + " " + rangeText + "）\n" +
        (data.samplePercentile != null && data.sampleSize > 0 ? t.copyPercentile.replace("{p}", String(data.samplePercentile)) + "\n" : "") +
        t.copyFooter
      : zhMode
      ? t.copyTitle + "\n" +
        t.copyOverall + "：" + (c.overallScore ?? 0) + "%（" + t.copyLogic + " " + (c.logicCorrect ?? 0) + "/" + (c.logicTotal ?? 0) + " · " + t.copyMemory + " " + (c.memorySpan ?? 0) + " · " + t.copySpeed + " " + (c.speedCorrect ?? 0) + "/" + (c.speedTotal ?? 0) + "）\n" +
        t.copyEstimate + "：" + (c.iqEstimate ?? 0) + "（" + t.copyRange + " " + rangeText + "）\n" +
        (data.samplePercentile != null && data.sampleSize > 0 ? t.copyPercentile.replace("{p}", String(data.samplePercentile)) + "\n" : "") +
        t.copyFooter
      : t.copyTitle + "\n" +
        t.copyOverall + ": " + (c.overallScore ?? 0) + "% (" + t.copyLogic + " " + (c.logicCorrect ?? 0) + "/" + (c.logicTotal ?? 0) + " · " + t.copyMemory + " " + (c.memorySpan ?? 0) + " · " + t.copySpeed + " " + (c.speedCorrect ?? 0) + "/" + (c.speedTotal ?? 0) + ")\n" +
        t.copyEstimate + ": " + (c.iqEstimate ?? 0) + " (" + t.copyRange + " " + rangeText + ")\n" +
        (data.samplePercentile != null && data.sampleSize > 0 ? t.copyPercentile.replace("{p}", String(data.samplePercentile)) + "\n" : "") +
        t.copyFooter;
    const done = () => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(summary).then(done).catch(() => {
        showToast(t.copyFailed, "error");
      });
    } else {
      showToast(t.copyFailed, "error");
    }
  }

  useEffect(() => {
    fetch("/api/assessment/cognitive/latest").then(r => r.json()).then(d => {
      setData(d);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  if (loading) return <div className="min-h-screen bg-navy-950 flex items-center justify-center"><div className="w-5 h-5 border-2 border-amber-500 border-t-transparent rounded-full animate-spin" /></div>;
  if (!data || "error" in data) {
    return <div className="min-h-screen bg-navy-950 text-white"><AppHeader showUser backTo="/dashboard" backLabel={t.dashboard} /><div className="flex items-center justify-center" style={{ minHeight: "calc(100vh - 56px)" }}><div className="text-center"><p className="text-slate-400 mb-4">{data?.error || t.noAssessment}</p><Link href="/assessment/cognitive" className="px-4 py-2 rounded-lg bg-amber-500 text-black text-sm font-semibold hover:bg-amber-400 transition-colors">{t.takeAssessment}</Link></div></div></div>;
  }

  const current = data.current;
  const previous = data.previous;
  const total = data.totalAssessments || 0;
  const iqRange = data.iqRange || [70, 140];
  const samplePercentile = data.samplePercentile;
  const sampleSize = data.sampleSize || 0;
  const iqLabel = current.iqEstimate >= 130 ? t.iqGifted : current.iqEstimate >= 115 ? t.iqAbove : current.iqEstimate >= 100 ? t.iqAverage : current.iqEstimate >= 85 ? t.iqBelow : t.iqLow;
  const prevDelta = previous ? current.overallScore - previous.overallScore : 0;
  const tocItems = [
    { id: "summary", label: t.overallScore },
    { id: "howto", label: t.howToRead },
    { id: "analysis", label: t.analysis },
  ];

  return (
    <div className="min-h-screen bg-navy-950 text-white">
      <AppHeader showUser backTo="/dashboard" backLabel={t.dashboard} />
      <main className="max-w-4xl mx-auto px-6 py-8">
        <Link href="/report/integrated" className="mb-6 flex items-center gap-2 rounded-lg border border-indigo-500/20 bg-indigo-500/10 px-4 py-2.5 text-xs text-indigo-300 hover:bg-indigo-500/15 transition-colors">
          <Sparkles className="w-3.5 h-3.5" />
          {t.integratedBanner}
          <ArrowRight className="w-3.5 h-3.5 ml-auto" />
        </Link>
        {data.quality && data.quality.warnings.length > 0 && (
          <div className="mb-6 p-4 rounded-lg bg-amber-500/10 border border-amber-500/20">
            <p className="text-xs text-amber-400 font-medium mb-1">{t.qualityNotice}</p>
            {data.quality.warnings.map((w, i) => <p key={i} className="text-xs text-amber-400/80">{jaMode ? translateWarningJa(w) : zhMode ? translateWarning(w) : w}</p>)}
          </div>
        )}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-semibold mb-1">{t.title}</h1>
            <p className="text-sm text-slate-400">{t.subtitle}</p>
          </div>
          <div className="flex items-center gap-3">
            {total > 1 && <span className="text-xs text-slate-500">{t.of}{total} / {total}</span>}
            <button onClick={() => window.print()} className="no-print inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-md bg-slate-500/10 text-slate-400 border border-slate-500/20 hover:bg-slate-500/20 transition-colors"><Printer className="w-3.5 h-3.5" />{t.print}</button>
            <button onClick={copySummary} className="no-print inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-md bg-amber-500/10 text-amber-400 border border-amber-500/20 hover:bg-amber-500/20 transition-colors"><Copy className="w-3.5 h-3.5" />{copied ? t.copied : t.copy}</button>
            <Link href="/report/cognitive/history" className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-md bg-slate-500/10 text-slate-400 border border-slate-500/20 hover:bg-slate-500/20 transition-colors"><History className="w-3.5 h-3.5" />{t.history}</Link>
            <Link href="/assessment/cognitive" className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-md bg-amber-500/10 text-amber-400 border border-amber-500/20 hover:bg-amber-500/20 transition-colors"><RotateCcw className="w-3.5 h-3.5" />{t.retake}</Link>
          </div>
        </div>

        {data.retake && (
          <div className={"mb-6 rounded-lg border p-4 text-xs leading-relaxed " + (data.retake.allowed ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-400/90" : "bg-amber-500/10 border-amber-500/20 text-amber-400/90")}>
            {data.retake.allowed ? t.retakeNow : t.retakeLater.replace("{n}", String(data.retake.retryInDays))}
          </div>
        )}

        <ReportToc items={tocItems} />

        <div id="summary" className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
          <div className="mq-surface rounded-xl p-6 text-center">
            <p className="text-xs text-slate-400 uppercase tracking-wider mb-2">{t.cognitiveEstimate}</p>
            <p className="text-5xl font-bold text-amber-400">{current.iqEstimate}</p>
            <p className="text-xs text-slate-500 mt-1">{iqLabel} {t.iqScale}</p>
            <p className="text-[10px] text-slate-500 mt-1">{t.typicalRange} {iqRange[0]}-{iqRange[1]}</p>
            {samplePercentile !== null && sampleSize > 0 ? <p className="text-[10px] text-emerald-400 mt-1">{t.betterThan.replace("{p}", String(samplePercentile)).replace("{n}", String(sampleSize))}</p> : <p className="text-[10px] text-slate-600 mt-1">{t.notEnough}</p>}
            {previous && <p className={"text-xs mt-2 " + (prevDelta > 0 ? "text-emerald-400" : prevDelta < 0 ? "text-red-400" : "text-slate-500")}>{prevDelta > 0 ? "+" : ""}{prevDelta} {t.points}</p>}
          </div>
          <div className="mq-surface rounded-xl p-6">
            <p className="text-xs text-slate-400 uppercase tracking-wider mb-1">{t.overallScore}</p>
            <p className="text-3xl font-bold">{current.overallScore}%</p>
            <div className="h-2 bg-navy-850/50 rounded-full mt-3"><div className="h-full bg-amber-500 rounded-full" style={{ width: current.overallScore + "%" }} /></div>
          </div>
          <div className="mq-surface rounded-xl p-6">
            <p className="text-xs text-slate-400 uppercase tracking-wider mb-3">{t.subtestBreakdown}</p>
            <div className="space-y-2 text-xs">
              <div className="flex justify-between"><span className="text-slate-400">{t.logic}</span><span className="font-mono">{current.logicCorrect}/{current.logicTotal}</span></div>
              <div className="flex justify-between"><span className="text-slate-400">{t.memory}</span><span className="font-mono">{t.memorySpan} {current.memorySpan} / {current.memoryBackwardSpan || 0}</span></div>
              <div className="flex justify-between"><span className="text-slate-400">{t.speed}</span><span className="font-mono">{current.speedCorrect}/{current.speedTotal}</span></div>
              <div className="flex justify-between"><span className="text-slate-400">{t.verbal}</span><span className="font-mono">{current.verbalCorrect}/{current.verbalTotal}</span></div>
              <div className="flex justify-between"><span className="text-slate-400">{t.numerical}</span><span className="font-mono">{current.numericalCorrect}/{current.numericalTotal}</span></div>
            </div>
          </div>
        </div>

        <div id="howto" className="mb-10 rounded-lg bg-amber-500/10 border border-amber-500/20 p-4 text-xs text-amber-400/90 leading-relaxed">
          <p className="font-medium mb-0.5">{t.howToRead}</p>
          <p>{t.howToReadBody}</p>
        </div>

        {isPro && <div id="analysis" className="space-y-4">
          <h2 className="text-sm font-semibold">{t.analysis}</h2>
          <div className="mq-surface rounded-xl p-6 text-sm text-slate-300 leading-relaxed space-y-3">
            {current.logicScore >= 75 ? <p>{t.logicHigh}</p> : current.logicScore < 40 ? <p>{t.logicLow}</p> : <p>{t.logicMid}</p>}
            {current.memorySpan >= 7 ? <p>{t.memoryHigh.replace("{span}", String(current.memorySpan))}</p> : current.memorySpan < 5 ? <p>{t.memoryLow}</p> : <p>{t.memoryMid}</p>}
            {current.speedScore >= 75 ? <p>{t.speedHigh}</p> : current.speedScore < 40 ? <p>{t.speedLow}</p> : <p>{t.speedMid}</p>}
            {current.verbalScore >= 75 ? <p>{t.verbalHigh}</p> : current.verbalScore < 40 ? <p>{t.verbalLow}</p> : <p>{t.verbalMid}</p>}
            {current.numericalScore >= 75 ? <p>{t.numericalHigh}</p> : current.numericalScore < 40 ? <p>{t.numericalLow}</p> : <p>{t.numericalMid}</p>}
          </div>
        </div>}
        {!isPro && <ProLockedPanel title={t.proLockedTitle} desc={t.proLockedDesc} cta={t.proLockedCta} />}

        <ReportActionPanel score={current.overallScore} />
        <AssessmentInfoSection info={COGNITIVE_INFO} />
      </main>
    </div>
  );
}
