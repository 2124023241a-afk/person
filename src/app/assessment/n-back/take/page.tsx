"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import AppHeader from "@/components/app-header";
import { useI18n } from "@/lib/i18n";
import { showToast } from "@/lib/toast";
import { seededRng, OBJECTIVE_TASK_SEED } from "@/lib/objective-tasks";
import { Check, X } from "lucide-react";

const LETTERS = "BCDFGHJKLMNPRSTVWZ";
const PRACTICE = 3;
const TOTAL = 24;
const ALL_TRIALS = PRACTICE + TOTAL;

const zh = {
  back: "返回",
  title: "N-Back 任务",
  hint: "记住两轮前的字母，判断当前字母是否与它相同。先保证正确，再保持节奏。",
  match: "匹配",
  noMatch: "不匹配",
  submit: "提交结果",
  submitting: "提交中...",
  failed: "提交失败。",
  complete: "任务完成，正在计算成绩",
  practice: "练习",
  formal: "正式",
  practiceHint: "先做 3 轮练习，不计入成绩。",
  level: "难度 N=2",
};

const en: typeof zh = {
  back: "Back",
  title: "N-Back Task",
  hint: "Remember the letter two positions back and decide whether the current letter matches. Be accurate first, then keep a steady pace.",
  match: "Match",
  noMatch: "No match",
  submit: "Submit",
  submitting: "Submitting...",
  failed: "Failed to submit.",
  complete: "Task complete, calculating results",
  practice: "Practice",
  formal: "Scored",
  practiceHint: "Complete 3 practice trials first. They do not count toward your score.",
  level: "Difficulty N=2",
};

const ja: typeof zh = {
  back: "戻る",
  title: "N-Back タスク",
  hint: "2つ前の文字を覚え、現在の文字が同じか判断します。正確さを優先し、リズムを保ちましょう。",
  match: "一致",
  noMatch: "不一致",
  submit: "送信",
  submitting: "送信中...",
  failed: "送信に失敗しました。",
  complete: "タスク完了、結果を計算中",
  practice: "練習",
  formal: "本番",
  practiceHint: "最初の3試行は練習です。スコアには含まれません。",
  level: "難易度 N=2",
};

function makeSequence(count: number, rnd: () => number): string[] {
  const seq: string[] = [];
  for (let i = 0; i < count; i += 1) {
    if (i >= 2 && rnd() < 0.3) {
      seq.push(seq[i - 2]);
      continue;
    }
    const used = new Set([seq[i - 1], seq[i - 2]].filter(Boolean));
    const pool = LETTERS.split("").filter((l) => !used.has(l));
    seq.push(pool[Math.floor(rnd() * pool.length)]);
  }
  return seq;
}

export default function NBackTake() {
  const router = useRouter();
  const t = useI18n(zh, en, ja);
  const [sequence] = useState<string[]>(() => {
    const rnd = seededRng(OBJECTIVE_TASK_SEED);
    return [...makeSequence(PRACTICE, rnd), ...makeSequence(TOTAL, rnd)];
  });
  const [current, setCurrent] = useState(0);
  const [responses, setResponses] = useState<Array<boolean | null>>(Array(ALL_TRIALS).fill(null));
  const [times, setTimes] = useState<number[]>([]);
  const [submitting, setSubmitting] = useState(false);
  const startRef = useRef(0);
  const lockedRef = useRef(false);

  useEffect(() => {
    startRef.current = Date.now();
  }, [current]);

  function respond(match: boolean) {
    if (lockedRef.current || responses[current] !== null) return;
    lockedRef.current = true;
    const rt = Date.now() - startRef.current;
    const next = [...responses];
    next[current] = match;
    setResponses(next);
    setTimes((prev) => [...prev, rt]);
    lockedRef.current = false;
    setCurrent(Math.min(ALL_TRIALS, current + 1));
  }

  async function submit() {
    const formalSeq = sequence.slice(PRACTICE);
    const formalResponses = responses.slice(PRACTICE);
    const correct = formalResponses.filter((r, i) => r === (i >= 2 && formalSeq[i] === formalSeq[i - 2])).length;
    const signals = formalSeq.slice(2).filter((_, i) => formalSeq[i + 2] === formalSeq[i]).length;
    const hits = formalResponses.filter((r, i) => r === true && i >= 2 && formalSeq[i] === formalSeq[i - 2]).length;
    const noises = TOTAL - signals;
    const falseAlarms = formalResponses.filter((r, i) => r === true && (i < 2 || formalSeq[i] !== formalSeq[i - 2])).length;
    const formalTimes = times.slice(PRACTICE);
    const avgResponseTime = formalTimes.reduce((s, v) => s + v, 0) / Math.max(1, formalTimes.length);
    setSubmitting(true);
    const res = await fetch("/api/assessment/n-back", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ correct, total: TOTAL, hits, signals, falseAlarms, noises, avgResponseTime }),
    });
    setSubmitting(false);
    if (res.ok) router.push("/report/n-back/latest");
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

  const isPractice = current < PRACTICE;
  return (
    <div className="min-h-screen bg-navy-950 text-white">
      <AppHeader showUser backTo="/assessment/n-back" backLabel={t.back} />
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
          <span className="text-[10px] px-2 py-0.5 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">{t.level}</span>
          {isPractice && <span className="text-[10px] text-slate-500">{t.practiceHint}</span>}
        </div>
        <p className="text-xs text-slate-500 mb-8">{t.hint}</p>
        <div className="h-40 flex items-center justify-center rounded-2xl mq-surface mb-8">
          <span className="text-7xl font-bold text-cyan-300 mq-numeral">{sequence[current]}</span>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <button onClick={() => respond(false)} className="mq-ghost-btn py-4 text-sm"><X className="w-4 h-4" />{t.noMatch}</button>
          <button onClick={() => respond(true)} className="mq-primary-btn py-4 text-sm"><Check className="w-4 h-4" />{t.match}</button>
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
