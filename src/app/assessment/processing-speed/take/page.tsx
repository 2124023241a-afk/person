"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import AppHeader from "@/components/app-header";
import { useI18n } from "@/lib/i18n";
import { showToast } from "@/lib/toast";
import { seededRng, shuffle, OBJECTIVE_TASK_SEED } from "@/lib/objective-tasks";

const SYMBOLS = ["▲", "●", "■", "★", "◆", "＋"];
const PRACTICE = 3;
const TOTAL = 24;
const ALL_TRIALS = PRACTICE + TOTAL;

const zh = {
  back: "返回",
  title: "处理速度任务",
  target: "目标",
  present: "有",
  absent: "没有",
  submit: "提交结果",
  submitting: "提交中...",
  failed: "提交失败。",
  complete: "任务完成，正在计算成绩",
  hint: "先保证正确，再尽量快。反应越稳定，一致性得分越高。",
  practice: "练习",
  formal: "正式",
  practiceHint: "先做 3 轮练习，不计入成绩。",
};

const en: typeof zh = {
  back: "Back",
  title: "Processing Speed Task",
  target: "Target",
  present: "Present",
  absent: "Absent",
  submit: "Submit",
  submitting: "Submitting...",
  failed: "Failed to submit.",
  complete: "Task complete, calculating results",
  hint: "Be accurate first, then as fast as you can. Stable responses improve the consistency score.",
  practice: "Practice",
  formal: "Scored",
  practiceHint: "Complete 3 practice trials first. They do not count toward your score.",
};

const ja: typeof zh = {
  back: "戻る",
  title: "処理速度タスク",
  target: "目標",
  present: "ある",
  absent: "ない",
  submit: "送信",
  submitting: "送信中...",
  failed: "送信に失敗しました。",
  complete: "タスク完了、結果を計算中",
  hint: "正確さを優先し、その上でできるだけ速く。反応が安定すると一貫性スコアが上がります。",
  practice: "練習",
  formal: "本番",
  practiceHint: "最初の3試行は練習です。スコアには含まれません。",
};

interface Trial {
  target: string;
  options: string[];
  present: boolean;
}

function makeOptions(target: string, present: boolean, rnd: () => number): string[] {
  const pool = SYMBOLS.filter((s) => s !== target);
  const shuffled = shuffle(pool, rnd).slice(0, 5);
  const all = present ? [target, ...shuffled] : shuffled;
  return shuffle(all, rnd);
}

function makeTrials(count: number, rnd: () => number): Trial[] {
  return Array.from({ length: count }, (_, i) => {
    const target = SYMBOLS[Math.floor(rnd() * SYMBOLS.length)];
    return { target, options: makeOptions(target, i % 2 === 0, rnd), present: i % 2 === 0 };
  });
}

function sd(values: number[]): number {
  if (values.length < 2) return 0;
  const mean = values.reduce((s, v) => s + v, 0) / values.length;
  return Math.sqrt(values.reduce((s, v) => s + (v - mean) ** 2, 0) / (values.length - 1));
}

export default function ProcessingSpeedTake() {
  const router = useRouter();
  const t = useI18n(zh, en, ja);
  const [trials] = useState<Trial[]>(() => {
    const rnd = seededRng(OBJECTIVE_TASK_SEED);
    return [...makeTrials(PRACTICE, rnd), ...makeTrials(TOTAL, rnd)];
  });
  const [current, setCurrent] = useState(0);
  const [responses, setResponses] = useState<Array<boolean | null>>(Array(ALL_TRIALS).fill(null));
  const [times, setTimes] = useState<number[]>([]);
  const [submitting, setSubmitting] = useState(false);
  const shownAtRef = useRef(0);
  const lockedRef = useRef(false);

  useEffect(() => {
    shownAtRef.current = Date.now();
  }, [current]);

  function respond(present: boolean) {
    if (lockedRef.current || responses[current] !== null) return;
    lockedRef.current = true;
    const rt = Date.now() - shownAtRef.current;
    const nextResponses = [...responses];
    nextResponses[current] = present;
    setResponses(nextResponses);
    setTimes((prev) => [...prev, rt]);
    lockedRef.current = false;
    setCurrent(Math.min(ALL_TRIALS, current + 1));
  }

  async function submit() {
    const formalResponses = responses.slice(PRACTICE);
    const formalTrials = trials.slice(PRACTICE);
    const formalTimes = times.slice(PRACTICE);
    const correct = formalResponses.filter((r, i) => r === formalTrials[i].present).length;
    const avgResponseTime = formalTimes.reduce((s, v) => s + v, 0) / Math.max(1, formalTimes.length);
    const rtSd = sd(formalTimes);
    setSubmitting(true);
    const res = await fetch("/api/assessment/processing-speed", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ correct, total: TOTAL, avgResponseTime, rtSd }),
    });
    setSubmitting(false);
    if (res.ok) router.push("/report/processing-speed/latest");
    else showToast(t.failed, "error");
  }

  if (current >= ALL_TRIALS) {
    return (
      <div className="min-h-screen bg-navy-950 text-white flex items-center justify-center">
        <div className="text-center">
          <p className="text-slate-300 mb-4">{t.complete}</p>
          <button onClick={submit} disabled={submitting} className="mq-primary-btn px-6 py-3">{submitting ? t.submitting : t.submit}</button>
        </div>
      </div>
    );
  }

  const trial = trials[current];
  const isPractice = current < PRACTICE;
  return (
    <div className="min-h-screen bg-navy-950 text-white">
      <AppHeader showUser backTo="/assessment/processing-speed" backLabel={t.back} />
      <main className="max-w-xl mx-auto px-4 py-10 text-center">
        <div className="mb-4 flex items-center justify-between text-xs text-slate-500">
          <span>{t.title}</span>
          <span className="mq-numeral">{current + 1}/{ALL_TRIALS}</span>
        </div>
        <div className="h-1 rounded-full bg-navy-800 overflow-hidden mb-6">
          <div className="h-full bg-cyan-500 transition-all duration-300" style={{ width: `${(current / ALL_TRIALS) * 100}%` }} />
        </div>
        <div className="mb-6 flex items-center justify-center gap-2">
          <span className={"text-[10px] px-2 py-0.5 rounded-full border " + (isPractice ? "bg-amber-500/15 text-amber-400 border-amber-500/25" : "bg-emerald-500/15 text-emerald-400 border-emerald-500/25")}>
            {isPractice ? t.practice : t.formal}
          </span>
          {isPractice && <span className="text-[10px] text-slate-500">{t.practiceHint}</span>}
        </div>
        <p className="text-xs text-slate-500 mb-8">{t.hint}</p>
        <div className="mb-8">
          <p className="text-xs text-slate-500 mb-2">{t.target}</p>
          <div className="h-24 flex items-center justify-center rounded-2xl mq-surface mb-6">
            <span className="text-6xl text-cyan-300">{trial.target}</span>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {trial.options.map((option, i) => (
              <div key={i} className="h-16 flex items-center justify-center rounded-xl mq-surface">
                <span className="text-3xl text-slate-200">{option}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <button onClick={() => respond(false)} className="mq-ghost-btn py-4 text-sm">{t.absent}</button>
          <button onClick={() => respond(true)} className="mq-primary-btn py-4 text-sm">{t.present}</button>
        </div>
        {current === ALL_TRIALS - 1 && responses[current] !== null && (
          <button onClick={submit} disabled={submitting} className="mt-6 mq-primary-btn px-6 py-3 text-sm">
            {submitting ? t.submitting : t.submit}
          </button>
        )}
      </main>
    </div>
  );
}
