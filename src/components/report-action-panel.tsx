"use client";

import { useI18n, useLang } from "@/lib/i18n";
import AddGoalButton from "@/components/add-goal-button";
import { Lightbulb, Target } from "lucide-react";

export interface ReportAction {
  en: string;
  zh: string;
  ja: string;
}

const zh = {
  level: "当前水平",
  high: "优秀",
  medium: "良好",
  low: "待提升",
  meaning: "这在工作中的意义",
  actions: "下一步行动",
  actionNote: "把行动加入成长目标，30 天后回看变化。",
};

const en: typeof zh = {
  level: "Current Level",
  high: "Strong",
  medium: "Developing",
  low: "Needs Practice",
  meaning: "What This Means at Work",
  actions: "Next Actions",
  actionNote: "Add actions to your growth goals and revisit after 30 days.",
};

const ja: typeof zh = {
  level: "現在の水準",
  high: "強い",
  medium: "発展中",
  low: "練習が必要",
  meaning: "仕事における意味",
  actions: "次のアクション",
  actionNote: "アクションを目標に追加し、30日後に振り返りましょう。",
};

export default function ReportActionPanel({
  score,
  meaning,
  actions,
}: {
  score: number;
  meaning?: ReportAction;
  actions?: ReportAction[];
}) {
  const t = useI18n(zh, en, ja);
  const { lang } = useLang();
  const level = score >= 80 ? t.high : score >= 60 ? t.medium : t.low;
  const i18n = (a: ReportAction) => (lang === "zh" ? a.zh : lang === "ja" ? a.ja : a.en);
  const resolvedMeaning = meaning ?? {
    en: score >= 80
      ? "Current performance is in a strong range. Keep using it in real tasks to maintain the edge."
      : score >= 60
        ? "Current performance is stable and usable. Targeted practice can move you into the strong range."
        : "There is clear room to grow. Add deliberate practice to your routine and retest in 7-14 days.",
    zh: score >= 80
      ? "当前表现处于优势区间。在真实任务中持续使用，能保持并放大优势。"
      : score >= 60
        ? "当前表现稳定可用。通过针对性练习和复盘，可以更快进入优势区间。"
        : "当前表现还有提升空间。把刻意练习加入日常计划，7-14 天后重测观察变化。",
    ja: score >= 80
      ? "現在のパフォーマンスは高い水準です。実際のタスクで使い続けることで維持・強化できます。"
      : score >= 60
        ? "現在のパフォーマンスは安定しています。的を絞った練習でより高い水準を目指せます。"
        : "改善の余地があります。意図的な練習を日常に加え、7〜14日後に再テストしましょう。",
  };
  const resolvedActions = actions ?? [
    { en: "Make this week's most relevant task a deliberate practice session.", zh: "把本周最相关的一项任务设为刻意练习。", ja: "今週最も関連するタスクを意図的な練習にする。" },
    { en: "Complete one related course and write down what changed.", zh: "完成一门相关课程并记录收获。", ja: "関連コースを1つ完了し、変化を記録する。" },
    { en: "Retest after 7 days and compare the trend.", zh: "7 天后重测并对比趋势。", ja: "7日後に再テストし、推移を比較する。" },
  ];
  return (
    <section className="mq-surface rounded-xl p-5 mb-8 border border-indigo-500/15">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div className="flex items-center gap-2">
          <span className="mq-icon-tile w-8 h-8 shrink-0"><Target className="w-4 h-4 text-indigo-400" /></span>
          <div>
            <p className="text-[10px] text-slate-500">{t.level}</p>
            <p className="text-sm font-semibold text-slate-100">{level} · {Math.round(score)}/100</p>
          </div>
        </div>
        <span className="mq-badge text-indigo-400 border-indigo-500/20 bg-indigo-500/10">{t.meaning}</span>
      </div>
      <p className="text-xs text-slate-400 leading-relaxed mb-5">{i18n(resolvedMeaning)}</p>
      <div className="flex items-center gap-2 mb-3">
        <Lightbulb className="w-3.5 h-3.5 text-amber-400" />
        <h3 className="text-xs font-semibold text-slate-200">{t.actions}</h3>
      </div>
      <div className="space-y-2">
        {resolvedActions.map((action, idx) => (
          <div key={idx} className="flex items-center justify-between gap-3 rounded-lg border border-white/10 bg-white/[0.025] px-3.5 py-2.5">
            <p className="text-xs text-slate-300 leading-relaxed">{i18n(action)}</p>
            <AddGoalButton title={i18n(action)} className="shrink-0" />
          </div>
        ))}
      </div>
      <p className="text-[10px] text-slate-500 mt-3">{t.actionNote}</p>
    </section>
  );
}
