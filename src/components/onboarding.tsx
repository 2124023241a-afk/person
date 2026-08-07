"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useI18n } from "@/lib/i18n";
import { createStorageStore } from "@/lib/local-storage";
import { ArrowLeft, ArrowRight, Check, Compass, Sparkles, Target } from "lucide-react";

const doneStore = createStorageStore<boolean>(
  "mindquest-onboarding-done",
  (raw) => raw === "1"
);

const zh = {
  title: "欢迎来到 MindQuest",
  stepLabel: "第 {n} 步 / 3",
  step1Title: "认识自己",
  step1Desc: "完成 6 项科学测评，建立你的能力基线：人格、智能、价值观、情商、能力与认知。",
  step2Title: "获得能力地图",
  step2Desc: "每项测评解锁可视化报告；六项完成后自动生成综合能力地图、人才档案与职业方向。",
  step3Title: "把洞察变成行动",
  step3Desc: "报告建议可以一键加入目标，成长页会生成 7 天冲刺，并用每周复盘追踪变化。",
  next: "下一步",
  prev: "上一步",
  start: "开始测评",
  skip: "跳过",
};

const en: typeof zh = {
  title: "Welcome to MindQuest",
  stepLabel: "Step {n} of 3",
  step1Title: "Know yourself",
  step1Desc: "Complete six science-based assessments to build your baseline: personality, intelligence, values, EQ, capability, and cognition.",
  step2Title: "Get your ability map",
  step2Desc: "Each assessment unlocks a visual report. After all six, you get an integrated map, talent profile, and career directions.",
  step3Title: "Turn insight into action",
  step3Desc: "Add report advice to goals with one click, get a 7-day sprint, and track change with weekly reviews.",
  next: "Next",
  prev: "Back",
  start: "Start Assessments",
  skip: "Skip",
};

const ja: typeof zh = {
  title: "MindQuestへようこそ",
  stepLabel: "ステップ {n} / 3",
  step1Title: "自分を知る",
  step1Desc: "6つの科学的テストで基盤をつくります：性格、知能、価値観、EQ、能力、認知。",
  step2Title: "能力マップを得る",
  step2Desc: "各テストでビジュアルレポートが解放され、6つ完了すると統合マップとタレントプロフィールが生成されます。",
  step3Title: "気づきを行動に",
  step3Desc: "レポートの提案をワンクリックで目標に追加し、7日間スプリントと週間レビューで変化を追跡します。",
  next: "次へ",
  prev: "戻る",
  start: "テストを始める",
  skip: "スキップ",
};

const steps = [
  { icon: <Compass className="w-6 h-6" />, key: "step1" },
  { icon: <Target className="w-6 h-6" />, key: "step2" },
  { icon: <Sparkles className="w-6 h-6" />, key: "step3" },
];

export default function Onboarding({ enabled }: { enabled: boolean }) {
  const router = useRouter();
  const t = useI18n(zh, en, ja);
  const [step, setStep] = useState(0);
  const modalRef = useRef<HTMLDivElement>(null);

  function finish() {
    doneStore.write(true);
  }

  function start() {
    finish();
    router.push("/assessment/big-five");
  }

  useEffect(() => {
    if (!enabled) return;
    const node = modalRef.current;
    const first = node?.querySelector<HTMLElement>("button");
    first?.focus();
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        finish();
        return;
      }
      if (event.key !== "Tab" || !node) return;
      const focusable = Array.from(node.querySelectorAll<HTMLElement>("button"));
      if (focusable.length === 0) return;
      const firstEl = focusable[0];
      const lastEl = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === firstEl) {
        event.preventDefault();
        lastEl.focus();
      } else if (!event.shiftKey && document.activeElement === lastEl) {
        event.preventDefault();
        firstEl.focus();
      }
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [enabled]);

  if (!enabled || doneStore.get()) return null;

  const item = steps[step];
  const titleKey = ("step" + (step + 1) + "Title") as "step1Title" | "step2Title" | "step3Title";
  const descKey = ("step" + (step + 1) + "Desc") as "step1Desc" | "step2Desc" | "step3Desc";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/95 backdrop-blur p-4 overflow-hidden">
      <div ref={modalRef} role="dialog" aria-modal="true" aria-labelledby="mq-onboarding-title" className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto mq-surface rounded-2xl border-indigo-500/30 p-6 md:p-8 shadow-2xl animate-fade-up">
        <div className="flex items-start justify-between mb-6">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <div className="w-8 h-8 rounded-lg bg-indigo-500 text-white flex items-center justify-center text-xs font-bold">MQ</div>
              <h1 id="mq-onboarding-title" className="text-xl font-semibold">{t.title}</h1>
            </div>
            <p className="text-xs text-slate-500 mt-2">{t.stepLabel.replace("{n}", String(step + 1))}</p>
          </div>
          <button onClick={finish} className="text-xs text-slate-500 hover:text-slate-300 transition-colors">{t.skip}</button>
        </div>

        <div className="flex items-center gap-4 mb-6">
          <div className={"w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 " + (step === 0 ? "bg-indigo-500/15 text-indigo-400" : step === 1 ? "bg-emerald-500/15 text-emerald-400" : "bg-amber-500/15 text-amber-400")}>
            {item.icon}
          </div>
          <div className="flex-1 min-w-0">
            <h2 className="text-base font-semibold mb-1 break-words">{t[titleKey]}</h2>
            <p className="text-sm text-slate-400 leading-relaxed break-words">{t[descKey]}</p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 mb-6">
          {[0, 1, 2].map((i) => (
            <span key={i} className={"h-1 rounded-full transition-all " + (i === step ? "w-8 bg-indigo-500" : "w-4 bg-navy-700")} />
          ))}
        </div>

        <div className="flex items-center justify-between">
          <button
            onClick={() => setStep((s) => Math.max(0, s - 1))}
            disabled={step === 0}
            className="inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-300 disabled:opacity-30 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />{t.prev}
          </button>
          {step < 2 ? (
            <button onClick={() => setStep((s) => s + 1)} className="mq-primary-btn px-5 py-2.5">
              {t.next}<ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button onClick={start} className="mq-green-btn px-5 py-2.5">
              <Check className="w-4 h-4" />{t.start}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
