"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import AppHeader from "@/components/app-header";
import { useI18n } from "@/lib/i18n";
import { showToast } from "@/lib/toast";
import { seededRng, OBJECTIVE_TASK_SEED } from "@/lib/objective-tasks";

const PRACTICE = 3;
const TOTAL = 40;
const ALL_TRIALS = PRACTICE + TOTAL;
const NUMBERS = [1, 2, 3, 4, 6, 7, 8, 9];

const zh = {
  back: "返回",
  title: "任务切换",
  parityRule: "奇偶规则",
  magnitudeRule: "大小规则",
  parityA: "奇数",
  parityB: "偶数",
  magnitudeA: "小于 5",
  magnitudeB: "大于 5",
  submit: "提交结果",
  submitting: "提交中...",
  failed: "提交失败。",
  complete: "任务完成，正在计算成绩",
  hint: "规则变化时不要犹豫。先保证正确，再尽量快。",
  practice: "练习",
  formal: "正式",
  practiceHint: "先做 3 轮练习，不计入成绩。",
};

const en: typeof zh = {
  back: "Back",
  title: "Task Switching",
  parityRule: "Parity rule",
  magnitudeRule: "Magnitude rule",
  parityA: "Odd",
  parityB: "Even",
  magnitudeA: "Below 5",
  magnitudeB: "Above 5",
  submit: "Submit",
  submitting: "Submitting...",
  failed: "Failed to submit.",
  complete: "Task complete, calculating results",
  hint: "Do not hesitate when the rule changes. Be accurate first, then as fast as you can.",
  practice: "Practice",
  formal: "Scored",
  practiceHint: "Complete 3 practice trials first. They do not count toward your score.",
};

const ja: typeof zh = {
  back: "戻る",
  title: "タスク切替",
  parityRule: "偶奇ルール",
  magnitudeRule: "大小ルール",
  parityA: "奇数",
  parityB: "偶数",
  magnitudeA: "5未満",
  magnitudeB: "5より上",
  submit: "送信",
  submitting: "送信中...",
  failed: "送信に失敗しました。",
  complete: "タスク完了、結果を計算中",
  hint: "ルールが変わっても迷わずに。正確さを優先し、その上で速く答えてください。",
  practice: "練習",
  formal: "本番",
  practiceHint: "最初の3試行は練習です。スコアには含まれません。",
};

interface Trial {
  rule: "parity" | "magnitude";
  number: number;
  correctAnswer: "A" | "B";
}

function makeTrials(count: number, rnd: () => number): Trial[] {
  const trials: Trial[] = [];
  let rule: "parity" | "magnitude" = rnd() > 0.5 ? "parity" : "magnitude";
  let switchCount = 0;
  for (let i = 0; i < count; i += 1) {
    if (i > 0 && (rnd() < 0.35 || switchCount < Math.floor(count * 0.25))) {
      rule = rule === "parity" ? "magnitude" : "parity";
      switchCount += 1;
    }
    const number = NUMBERS[Math.floor(rnd() * NUMBERS.length)];
    const correctAnswer = rule === "parity"
      ? (number % 2 === 1 ? "A" : "B")
      : (number < 5 ? "A" : "B");
    trials.push({ rule, number, correctAnswer });
  }
  return trials;
}

function avg(values: number[]): number {
  return values.reduce((s, v) => s + v, 0) / Math.max(1, values.length);
}

export default function TaskSwitchingTake() {
  const router = useRouter();
  const t = useI18n(zh, en, ja);
  const [trials] = useState<Trial[]>(() => {
    const rnd = seededRng(OBJECTIVE_TASK_SEED);
    return [...makeTrials(PRACTICE, rnd), ...makeTrials(TOTAL, rnd)];
  });
  const [current, setCurrent] = useState(0);
  const [responses, setResponses] = useState<Array<"A" | "B" | null>>(Array(ALL_TRIALS).fill(null));
  const [times, setTimes] = useState<number[]>([]);
  const [submitting, setSubmitting] = useState(false);
  const shownAtRef = useRef(0);
  const lockedRef = useRef(false);

  useEffect(() => {
    shownAtRef.current = Date.now();
  }, [current]);

  function respond(answer: "A" | "B") {
    if (lockedRef.current || responses[current] !== null) return;
    lockedRef.current = true;
    const rt = Date.now() - shownAtRef.current;
    const next = [...responses];
    next[current] = answer;
    setResponses(next);
    setTimes((prev) => [...prev, rt]);
    lockedRef.current = false;
    setCurrent(Math.min(ALL_TRIALS, current + 1));
  }

  async function submit() {
    const formalTrials = trials.slice(PRACTICE);
    const formalResponses = responses.slice(PRACTICE);
    const formalTimes = times.slice(PRACTICE);
    const correct = formalResponses.filter((r, i) => r === formalTrials[i].correctAnswer).length;
    const switchTimes: number[] = [];
    const repeatTimes: number[] = [];
    let switchCorrect = 0;
    let repeatCorrect = 0;
    for (let i = 0; i < formalTrials.length; i += 1) {
      const isSwitch = i > 0 && formalTrials[i - 1].rule !== formalTrials[i].rule;
      const ok = formalResponses[i] === formalTrials[i].correctAnswer;
      if (isSwitch) {
        switchTimes.push(formalTimes[i]);
        if (ok) switchCorrect += 1;
      } else {
        repeatTimes.push(formalTimes[i]);
        if (ok) repeatCorrect += 1;
      }
    }
    const avgResponseTime = avg(formalTimes);
    const switchTrials = switchTimes.length;
    const switchCost = Math.max(0, avg(switchTimes) - avg(repeatTimes));
    setSubmitting(true);
    const res = await fetch("/api/assessment/task-switching", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        correct,
        total: TOTAL,
        avgResponseTime,
        switchTrials,
        switchCorrect,
        repeatCorrect,
        switchCost,
      }),
    });
    setSubmitting(false);
    if (res.ok) router.push("/report/task-switching/latest");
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
  const parity = trial.rule === "parity";
  const isPractice = current < PRACTICE;
  return (
    <div className="min-h-screen bg-navy-950 text-white">
      <AppHeader showUser backTo="/assessment/task-switching" backLabel={t.back} />
      <main className="max-w-xl mx-auto px-4 py-10 text-center">
        <div className="mb-4 flex items-center justify-between text-xs text-slate-500">
          <span>{t.title}</span>
          <span className="mq-numeral">{current + 1}/{ALL_TRIALS}</span>
        </div>
        <div className="h-1 rounded-full bg-navy-800 overflow-hidden mb-6">
          <div className="h-full bg-violet-500 transition-all duration-300" style={{ width: `${(current / ALL_TRIALS) * 100}%` }} />
        </div>
        <div className="mb-6 flex items-center justify-center gap-2">
          <span className={"text-[10px] px-2 py-0.5 rounded-full border " + (isPractice ? "bg-amber-500/15 text-amber-400 border-amber-500/25" : "bg-emerald-500/15 text-emerald-400 border-emerald-500/25")}>
            {isPractice ? t.practice : t.formal}
          </span>
          {isPractice && <span className="text-[10px] text-slate-500">{t.practiceHint}</span>}
        </div>
        <p className="text-xs text-slate-500 mb-8">{t.hint}</p>
        <div className="mb-4">
          <span className={"inline-flex items-center px-3 py-1.5 rounded-full text-xs font-semibold border " + (parity ? "bg-cyan-500/15 text-cyan-300 border-cyan-500/25" : "bg-violet-500/15 text-violet-300 border-violet-500/25")}>
            {parity ? t.parityRule : t.magnitudeRule}
          </span>
        </div>
        <div className="h-40 flex items-center justify-center rounded-2xl mq-surface mb-8">
          <span className="text-8xl font-bold text-slate-100 mq-numeral">{trial.number}</span>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <button disabled={submitting} onClick={() => respond("A")} className="mq-ghost-btn py-4 text-sm">{parity ? t.parityA : t.magnitudeA}</button>
          <button disabled={submitting} onClick={() => respond("B")} className="mq-primary-btn py-4 text-sm">{parity ? t.parityB : t.magnitudeB}</button>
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
