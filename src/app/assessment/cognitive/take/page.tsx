"use client";

import { useEffectEvent, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { matrixItems, numericalItems, symbolItems, verbalItems } from "@/lib/questions/cognitive";
import { showToast } from "@/lib/toast";
import { LangToggle, useI18n } from "@/lib/i18n";
import { createStorageStore, useStorageValue } from "@/lib/local-storage";
import { ArrowRight, Clock } from "lucide-react";

const STORAGE_KEY = "mindquest-cog-progress";
type Phase = "intro" | "matrix" | "digitspan" | "symbol" | "verbal" | "numerical" | "done";

interface DigitResults {
  correct: number;
  total: number;
}

interface DigitAttempt {
  length: number;
  backward: boolean;
  correct: boolean;
}

interface SymbolAnswer {
  itemId: number;
  correct: boolean;
  same?: boolean;
  time: number;
}

interface CognitiveProgress {
  phase: Phase;
  matrixIdx: number;
  matrixAnswers: number[];
  digitLen: number;
  digitResults: DigitResults;
  digitAttempts: DigitAttempt[];
  digitMaxSpan: number;
  digitBackward: boolean;
  digitBackwardSpan: number;
  symIdx: number;
  symAnswers: SymbolAnswer[];
  verbalIdx: number;
  verbalAnswers: number[];
  numericalIdx: number;
  numericalAnswers: number[];
}

const progressStore = createStorageStore<CognitiveProgress>(
  STORAGE_KEY,
  (raw) => {
    if (!raw) return null;
    try {
      const parsed = JSON.parse(raw) as CognitiveProgress & { phase?: string };
      if (parsed && parsed.phase && parsed.phase !== "intro" && parsed.phase !== "done") return parsed as CognitiveProgress;
      return null;
    } catch {
      return null;
    }
  }
);

function currentTimeMs() {
  return Date.now();
}

function decodeCell(code: number) {
  return { shape: code & 0x7, fill: (code >> 3) & 0x7, rotation: (code >> 6) & 0x3, color: (code >> 8) & 0x7 };
}

const shapePaths: Record<number, string> = {
  0: "M25 8 A17 17 0 1 1 25 42 A17 17 0 1 1 25 8",
  1: "M12 12 L38 12 L38 38 L12 38 Z",
  2: "M25 6 L44 44 L6 44 Z",
  3: "M25 6 L44 25 L25 44 L6 25 Z",
  4: "M12 8 L25 20 L38 8 L38 25 L25 38 L12 25 Z",
  5: "M25 3 L30 16 L43 16 L32 24 L36 38 L25 30 L14 38 L18 24 L7 16 L20 16 Z",
  6: "M25 6 A10 10 0 0 1 35 16 L42 40 L25 30 L8 40 L15 16 A10 10 0 0 1 25 6",
  7: "M25 3 L33 10 L40 10 L36 18 L40 26 L33 26 L25 33 L17 26 L10 26 L14 18 L10 10 L17 10 Z",
};
const colors = ["#71717a", "#60a5fa", "#34d399", "#f87171", "#fbbf24", "#a78bfa", "#fb923c", "#2dd4bf"];
const fillStyles: Record<number, string> = {
  0: "none",
  1: "url(#half)",
  2: "currentColor",
  3: "url(#stripe)",
  4: "url(#dot)",
  5: "url(#check)",
};

function CellShape({ code, size = 64 }: { code: number; size?: number }) {
  const { shape, fill, rotation, color } = decodeCell(code);
  const c = colors[color] || colors[0];
  return (
    <svg width={size} height={size} viewBox="0 0 50 50" style={{ transform: "rotate(" + rotation * 90 + "deg)", color: c }}>
      <defs>
        <pattern id="half" width="50" height="50" patternUnits="userSpaceOnUse"><rect width="50" height="25" fill="currentColor" /></pattern>
        <pattern id="stripe" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="5" height="10" fill="currentColor" /></pattern>
        <pattern id="dot" width="8" height="8" patternUnits="userSpaceOnUse"><circle cx="4" cy="4" r="2" fill="currentColor" /></pattern>
        <pattern id="check" width="16" height="16" patternUnits="userSpaceOnUse"><rect width="8" height="8" fill="currentColor" /><rect x="8" y="8" width="8" height="8" fill="currentColor" /></pattern>
      </defs>
      <path d={shapePaths[shape] || shapePaths[0]} fill={fillStyles[fill] || "none"} stroke="currentColor" strokeWidth="2" opacity={fillStyles[fill] === "none" ? 0.5 : 1} />
    </svg>
  );
}

const zh = {
  introTitle: "认知能力测评",
  introDesc: "五个互动子测验，测量逻辑推理、工作记忆、加工速度、语言推理与数理推理。约需 20-25 分钟。",
  begin: "开始测评",
  resumeTitle: "继续上次的测评",
  resumeDesc: "你有未完成的认知能力测评（{part} 阶段）。是否继续上次进度？",
  resume: "继续",
  startFresh: "重新开始",
  exit: "退出测评",
  back: "返回测评",
  logic: "逻辑推理",
  workingMemory: "工作记忆 - 数字广度",
  processingSpeed: "加工速度",
  verbal: "语言推理",
  numerical: "数理推理",
  length: "长度",
  streak: "连错",
  enterSequence: "输入刚才的数字序列：",
  enterReverse: "按倒序输入刚才的数字：",
  forward: "正向",
  backward: "倒背",
  submit: "提交",
  same: "相同",
  different: "不同",
  submitFailed: "提交失败，请重试。",
  retakeWait: "暂时不能重测",
  retakeBlocked: "免费用户 30 天内不能重测认知测试，请 {n} 天后再试。升级 Pro 可无限重测。",
  viewReport: "查看报告",
};

const en: typeof zh = {
  introTitle: "Cognitive Assessment",
  introDesc: "Five interactive subtests measuring reasoning, working memory, processing speed, verbal reasoning, and numerical reasoning. Approximately 20-25 minutes.",
  begin: "Begin Test",
  resumeTitle: "Resume Previous Session",
  resumeDesc: "You have an unfinished Cognitive assessment ({part} stage). Continue where you left off?",
  resume: "Resume",
  startFresh: "Start Fresh",
  exit: "Exit to Dashboard",
  back: "Back to Assessment",
  logic: "Logical Reasoning",
  workingMemory: "Working Memory - Digit Span",
  processingSpeed: "Processing Speed",
  verbal: "Verbal Reasoning",
  numerical: "Numerical Reasoning",
  length: "Length",
  streak: "Streak",
  enterSequence: "Enter the sequence:",
  enterReverse: "Enter the sequence in reverse order:",
  forward: "Forward",
  backward: "Backward",
  submit: "Submit",
  same: "SAME",
  different: "DIFFERENT",
  submitFailed: "Failed to submit. Please try again.",
  retakeWait: "Retake not available yet",
  retakeBlocked: "Free users can retake the cognitive test once every 30 days. Please try again in {n} days, or upgrade to Pro for unlimited retakes.",
  viewReport: "View report",
};

export default function CognitiveTake() {
  const router = useRouter();
  const t = useI18n(zh, en);
  const [phase, setPhase] = useState<Phase>("intro");
  const [matrixIdx, setMatrixIdx] = useState(0);
  const [matrixAnswers, setMatrixAnswers] = useState<number[]>([]);
  const [matrixTime, setMatrixTime] = useState(0);
  const [timer, setTimer] = useState(45);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const [digitPhase, setDigitPhase] = useState<"show" | "input">("show");
  const [digitLen, setDigitLen] = useState(3);
  const [digits, setDigits] = useState<number[]>([]);
  const [digitInput, setDigitInput] = useState("");
  const [digitResults, setDigitResults] = useState<DigitResults>({ correct: 0, total: 0 });
  const [digitAttempts, setDigitAttempts] = useState<DigitAttempt[]>([]);
  const [digitFailStreak, setDigitFailStreak] = useState(0);
  const [digitMaxSpan, setDigitMaxSpan] = useState(0);
  const [digitBackward, setDigitBackward] = useState(false);
  const [digitBackwardSpan, setDigitBackwardSpan] = useState(0);
  const [symIdx, setSymIdx] = useState(0);
  const [symAnswers, setSymAnswers] = useState<SymbolAnswer[]>([]);
  const symStartRef = useRef(0);
  const [symTimer, setSymTimer] = useState(3);
  const symTimerRef = useRef<NodeJS.Timeout | null>(null);
  const [verbalIdx, setVerbalIdx] = useState(0);
  const [verbalAnswers, setVerbalAnswers] = useState<number[]>([]);
  const [numericalIdx, setNumericalIdx] = useState(0);
  const [numericalAnswers, setNumericalAnswers] = useState<number[]>([]);
  const [submitting, setSubmitting] = useState(false);
  const [retakeBlocked, setRetakeBlocked] = useState<string | null>(null);
  const [resumeDismissed, setResumeDismissed] = useState(false);
  const resumeData = useStorageValue(progressStore);
  const showResume = resumeData !== null && !resumeDismissed;

  function saveProgress(overrides: Partial<CognitiveProgress> = {}) {
    progressStore.write({
      phase,
      matrixIdx,
      matrixAnswers,
      digitLen,
      digitResults,
      digitAttempts,
      digitMaxSpan,
      digitBackward,
      digitBackwardSpan,
      symIdx,
      symAnswers,
      verbalIdx,
      verbalAnswers,
      numericalIdx,
      numericalAnswers,
      ...overrides,
    });
  }

  function resumeSession() {
    if (!resumeData) return;
    const d = resumeData;
    setPhase(d.phase);
    setMatrixIdx(d.matrixIdx || 0);
    setMatrixAnswers(d.matrixAnswers || []);
    setDigitLen(d.digitLen || 3);
    setDigitResults(d.digitResults || { correct: 0, total: 0 });
    setDigitAttempts(d.digitAttempts || []);
    setDigitMaxSpan(d.digitMaxSpan || 0);
    setDigitBackward(d.digitBackward || false);
    setDigitBackwardSpan(d.digitBackwardSpan || 0);
    setSymIdx(d.symIdx || 0);
    setSymAnswers(d.symAnswers || []);
    setVerbalIdx(d.verbalIdx || 0);
    setVerbalAnswers(d.verbalAnswers || []);
    setNumericalIdx(d.numericalIdx || 0);
    setNumericalAnswers(d.numericalAnswers || []);
    if (d.phase === "matrix") setTimer(45);
    if (d.phase === "digitspan") generateDigits(d.digitLen || 3);
    if (d.phase === "symbol") {
      setSymTimer(3);
      symStartRef.current = currentTimeMs();
    }
    setResumeDismissed(true);
  }

  function startFresh() {
    progressStore.write(null);
    setResumeDismissed(true);
  }

  function startMatrix() {
    setPhase("matrix");
    setTimer(45);
    saveProgress({ phase: "matrix" });
  }

  function generateDigits(len: number) {
    const d = Array.from({ length: len }, () => Math.floor(Math.random() * 9) + 1);
    setDigits(d);
    setDigitInput("");
    setDigitPhase("show");
    let i = 0;
    const interval = setInterval(() => {
      i++;
      if (i >= len) {
        clearInterval(interval);
        setTimeout(() => setDigitPhase("input"), 500);
      }
    }, 1000);
  }

  function startDigitSpan() {
    setPhase("digitspan");
    setDigitLen(3);
    setDigitFailStreak(0);
    setDigitMaxSpan(0);
    setDigitBackward(false);
    setDigitBackwardSpan(0);
    setDigitResults({ correct: 0, total: 0 });
    generateDigits(3);
  }

  const handleMatrixTimeout = useEffectEvent(() => {
    const nextAnswers = [...matrixAnswers, -1];
    setMatrixAnswers(nextAnswers);
    const n = matrixIdx + 1;
    if (n < matrixItems.length) {
      setMatrixIdx(n);
      setTimer(45);
      saveProgress({ phase: "matrix", matrixIdx: n, matrixAnswers: nextAnswers });
    } else {
      startDigitSpan();
      saveProgress({
        phase: "digitspan",
        matrixIdx: n,
        matrixAnswers: nextAnswers,
        digitLen: 3,
        digitResults: { correct: 0, total: 0 },
        digitMaxSpan: 0,
      });
    }
  });

  function selectMatrixAnswer(idx: number) {
    if (timerRef.current) clearInterval(timerRef.current);
    const nextAnswers = [...matrixAnswers, idx];
    setMatrixTime((t) => t + (45 - timer));
    setMatrixAnswers(nextAnswers);
    const n = matrixIdx + 1;
    if (n < matrixItems.length) {
      setMatrixIdx(n);
      setTimer(45);
      saveProgress({ phase: "matrix", matrixIdx: n, matrixAnswers: nextAnswers });
    } else {
      startDigitSpan();
      saveProgress({
        phase: "digitspan",
        matrixIdx: n,
        matrixAnswers: nextAnswers,
        digitLen: 3,
        digitResults: { correct: 0, total: 0 },
        digitMaxSpan: 0,
      });
    }
  }

  function submitDigits() {
    const target = digitBackward ? [...digits].reverse().join("") : digits.join("");
    const correct = digitInput === target;
    const attempt = { length: digitLen, backward: digitBackward, correct };
    const nextAttempts = [...digitAttempts, attempt];
    setDigitAttempts(nextAttempts);
    const nr = { correct: digitResults.correct + (correct ? 1 : 0), total: digitResults.total + 1 };
    const spanKey = digitBackward ? digitBackwardSpan : digitMaxSpan;
    const nextSpan = correct && digitLen > spanKey ? digitLen : spanKey;
    const maxLen = digitBackward ? 8 : 9;
    setDigitResults(nr);
    if (correct) {
      setDigitFailStreak(0);
      if (digitBackward) {
        if (digitLen > digitBackwardSpan) setDigitBackwardSpan(nextSpan);
        if (digitLen < maxLen) {
          const nextLen = digitLen + 1;
          setDigitLen(nextLen);
          generateDigits(nextLen);
          saveProgress({ digitResults: nr, digitAttempts: nextAttempts, digitBackward: true, digitBackwardSpan: nextSpan, digitLen: nextLen });
        } else {
          finishDigitSpan(nr, digitMaxSpan, nextSpan);
        }
      } else {
        if (digitLen > digitMaxSpan) setDigitMaxSpan(nextSpan);
        if (digitLen < maxLen) {
          const nextLen = digitLen + 1;
          setDigitLen(nextLen);
          generateDigits(nextLen);
          saveProgress({ digitResults: nr, digitAttempts: nextAttempts, digitMaxSpan: nextSpan, digitLen: nextLen, digitBackward: false, digitBackwardSpan });
        } else {
          startBackwardSpan(nr);
        }
      }
    } else {
      const ns = digitFailStreak + 1;
      setDigitFailStreak(ns);
      if (ns >= 2) {
        if (digitBackward) {
          finishDigitSpan(nr, digitMaxSpan, nextSpan);
        } else {
          startBackwardSpan(nr);
        }
      } else {
        generateDigits(digitLen);
        saveProgress({ digitResults: nr, digitAttempts: nextAttempts, digitBackward, digitBackwardSpan, digitMaxSpan });
      }
    }
  }

  function startBackwardSpan(results: DigitResults = digitResults) {
    setDigitBackward(true);
    setDigitLen(2);
    setDigitFailStreak(0);
    generateDigits(2);
    saveProgress({
      phase: "digitspan",
      digitBackward: true,
      digitLen: 2,
      digitResults: results,
      digitMaxSpan,
      digitBackwardSpan: 0,
    });
  }

  function finishDigitSpan(results: DigitResults = digitResults, maxSpan: number = digitMaxSpan, backwardSpan: number = digitBackwardSpan) {
    setPhase("symbol");
    setSymIdx(0);
    setSymAnswers([]);
    setSymTimer(3);
    symStartRef.current = currentTimeMs();
    saveProgress({ phase: "symbol", symIdx: 0, symAnswers: [], digitResults: results, digitMaxSpan: maxSpan, digitBackward: false, digitBackwardSpan: backwardSpan });
  }

  function startVerbal() {
    setPhase("verbal");
    setVerbalIdx(0);
    setVerbalAnswers([]);
    saveProgress({ phase: "verbal", verbalIdx: 0, verbalAnswers: [], numericalIdx, numericalAnswers });
  }

  function selectVerbalAnswer(idx: number) {
    const next = [...verbalAnswers, idx];
    setVerbalAnswers(next);
    const n = verbalIdx + 1;
    if (n < verbalItems.length) {
      setVerbalIdx(n);
      saveProgress({ phase: "verbal", verbalIdx: n, verbalAnswers: next, numericalIdx, numericalAnswers });
    } else {
      startNumerical(next);
    }
  }

  function startNumerical(verbal: number[] = verbalAnswers) {
    setPhase("numerical");
    setNumericalIdx(0);
    setNumericalAnswers([]);
    saveProgress({ phase: "numerical", verbalIdx: verbalItems.length, verbalAnswers: verbal, numericalIdx: 0, numericalAnswers: [] });
  }

  function selectNumericalAnswer(idx: number) {
    const next = [...numericalAnswers, idx];
    setNumericalAnswers(next);
    const n = numericalIdx + 1;
    if (n < numericalItems.length) {
      setNumericalIdx(n);
      saveProgress({ phase: "numerical", numericalIdx: n, numericalAnswers: next, verbalIdx, verbalAnswers });
    } else {
      saveProgress({ phase: "numerical", numericalIdx: n, numericalAnswers: next, verbalIdx, verbalAnswers });
      submitAll(symAnswers, verbalAnswers, next);
    }
  }

  async function submitAll(symList: SymbolAnswer[] = symAnswers, verbalList: number[] = verbalAnswers, numericalList: number[] = numericalAnswers) {
    setSubmitting(true);
    const allAnswers = [
      ...matrixAnswers.map((a, i) => ({ questionId: i + 1, dimension: "matrix", score: a, time: 0 })),
      ...symList.map((a, i) => ({ questionId: i + 100, dimension: "symbol", score: a.correct ? 1 : 0, time: a.time, same: a.same })),
      ...verbalList.map((a, i) => ({ questionId: i + 1000, dimension: "verbal", score: a, time: 0 })),
      ...numericalList.map((a, i) => ({ questionId: i + 2000, dimension: "numerical", score: a, time: 0 })),
    ];
    const res = await fetch("/api/assessment/cognitive", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ answers: allAnswers, digitSpanAttempts: digitAttempts, matrixTime }),
    });
    if (res.ok) {
      progressStore.write(null);
      router.push("/report/cognitive/latest");
    } else {
      const data = await res.json().catch(() => null);
      if (res.status === 429 && data?.retryInDays != null) {
        progressStore.write(null);
        setRetakeBlocked(t.retakeBlocked.replace("{n}", String(data.retryInDays)));
      } else {
        showToast(t.submitFailed, "error");
      }
    }
    setSubmitting(false);
  }

  const handleSymbolTimeout = useEffectEvent(() => {
    const item = symbolItems[symIdx];
    const next = [...symAnswers, { itemId: item.id, correct: false, time: 3000 }];
    setSymAnswers(next);
    const nextIdx = symIdx + 1;
    if (nextIdx < symbolItems.length) {
      setSymIdx(nextIdx);
      setSymTimer(3);
      setTimeout(() => {
        symStartRef.current = currentTimeMs();
      }, 300);
      saveProgress({ phase: "symbol", symIdx: nextIdx, symAnswers: next });
    } else {
      saveProgress({ phase: "verbal", symIdx: nextIdx, symAnswers: next });
      startVerbal();
    }
  });

  function answerSymbol(same: boolean) {
    if (symTimerRef.current) clearInterval(symTimerRef.current);
    const item = symbolItems[symIdx];
    const time = currentTimeMs() - symStartRef.current;
    const next = [...symAnswers, { itemId: item.id, correct: same === item.same, same, time }];
    setSymAnswers(next);
    const nextIdx = symIdx + 1;
    setSymTimer(3);
    if (nextIdx < symbolItems.length) {
      setSymIdx(nextIdx);
      setTimeout(() => {
        symStartRef.current = currentTimeMs();
      }, 300);
      saveProgress({ phase: "symbol", symIdx: nextIdx, symAnswers: next });
    } else {
      saveProgress({ phase: "verbal", symIdx: nextIdx, symAnswers: next });
      startVerbal();
    }
  }

  useEffect(() => {
    if (phase !== "matrix") return;
    timerRef.current = setInterval(() => {
      setTimer((t) => (t <= 1 ? 0 : t - 1));
    }, 1000);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [matrixIdx, phase]);

  useEffect(() => {
    if (phase !== "matrix" || timer !== 0) return;
    const id = setTimeout(() => handleMatrixTimeout(), 0);
    return () => clearTimeout(id);
  }, [phase, timer]);

  useEffect(() => {
    if (phase !== "symbol") return;
    symTimerRef.current = setInterval(() => {
      setSymTimer((t) => (t <= 1 ? 0 : t - 1));
    }, 1000);
    return () => {
      if (symTimerRef.current) clearInterval(symTimerRef.current);
    };
  }, [symIdx, phase]);

  useEffect(() => {
    if (phase !== "symbol" || symTimer !== 0) return;
    const id = setTimeout(() => handleSymbolTimeout(), 0);
    return () => clearTimeout(id);
  }, [phase, symTimer]);

  const langToggle = (
    <>
      <Link href="/assessment/cognitive" className="fixed top-4 left-4 z-30 text-xs text-slate-500 hover:text-slate-300 transition-colors">{t.back}</Link>
      <LangToggle className="fixed top-4 right-4 z-30" />
    </>
  );

  if (retakeBlocked) {
    return (
      <div className="min-h-screen bg-navy-950 flex items-center justify-center">{langToggle}
        <div className="text-center max-w-md px-6">
          <div className="w-12 h-12 rounded-xl bg-amber-500/15 text-amber-400 flex items-center justify-center mx-auto mb-4"><Clock className="w-6 h-6" /></div>
          <h2 className="text-xl font-semibold text-white mb-2">{t.retakeWait}</h2>
          <p className="text-slate-400 text-sm mb-6">{retakeBlocked}</p>
          <Link href="/report/cognitive/latest" className="inline-flex items-center gap-1.5 text-xs px-4 py-2 rounded-lg bg-amber-500 text-black font-semibold hover:bg-amber-400 transition-colors">{t.viewReport}<ArrowRight className="w-3.5 h-3.5" /></Link>
        </div>
      </div>
    );
  }

  if (submitting) {
    return <div className="min-h-screen bg-navy-950 flex items-center justify-center">{langToggle}<div className="w-5 h-5 border-2 border-amber-500 border-t-transparent rounded-full animate-spin" /></div>;
  }

  if (phase === "intro") {
    if (showResume && resumeData) {
      const part = resumeData.phase === "matrix" ? t.logic : resumeData.phase === "digitspan" ? t.workingMemory : t.processingSpeed;
      return (
        <div className="min-h-screen bg-navy-950 flex items-center justify-center">{langToggle}
          <div className="text-center max-w-sm">
            <h2 className="text-lg font-semibold text-white mb-2">{t.resumeTitle}</h2>
            <p className="text-sm text-slate-400 mb-6">{t.resumeDesc.replace("{part}", part)}</p>
            <div className="flex gap-3 justify-center">
              <button onClick={resumeSession} className="px-6 py-2.5 rounded-lg bg-amber-500 text-black text-sm font-semibold hover:bg-amber-400 transition-colors">{t.resume}</button>
              <button onClick={startFresh} className="px-6 py-2.5 rounded-lg border border-slate-600 text-slate-300 text-sm hover:bg-slate-800 transition-colors">{t.startFresh}</button>
              <button onClick={() => router.push("/dashboard")} className="px-6 py-2.5 rounded-lg border border-slate-700 text-slate-400 text-sm hover:bg-slate-800 transition-colors">{t.exit}</button>
            </div>
          </div>
        </div>
      );
    }
    return (
      <div className="min-h-screen bg-navy-950 flex items-center justify-center">{langToggle}
        <div className="text-center max-w-md">
          <h1 className="text-2xl font-bold text-white mb-4">{t.introTitle}</h1>
          <p className="text-slate-400 text-sm mb-8">{t.introDesc}</p>
          <button onClick={startMatrix} className="inline-flex items-center gap-2 px-8 py-3 rounded-lg bg-amber-500 text-black font-semibold hover:bg-amber-400 transition-colors">{t.begin}<ArrowRight className="w-4 h-4" /></button>
        </div>
      </div>
    );
  }

  if (phase === "matrix") {
    const item = matrixItems[matrixIdx];
    return (
      <div className="min-h-screen bg-navy-950 flex items-center justify-center px-4">{langToggle}
        <div className="max-w-xl w-full">
          <div className="flex items-center justify-between mb-4 text-xs text-slate-500">
            <span>{t.logic}</span>
            <span>{matrixIdx + 1}/{matrixItems.length}</span>
            <span className="text-amber-400 font-mono">{timer}s</span>
          </div>
          <div className="w-full h-1 bg-navy-850/50 rounded-full mb-8"><div className="h-full bg-amber-500 rounded-full" style={{ width: ((matrixIdx / matrixItems.length) * 100) + "%" }} /></div>
          <p className="text-sm text-slate-300 mb-6 text-center">{item.rule}</p>
          <div className="grid grid-cols-3 gap-1.5 mb-8 w-fit mx-auto">
            {item.grid.flatMap((row, ri) => row.map((cell, ci) => (
              <div key={ri + "-" + ci} className="w-[88px] h-[88px] bg-navy-800 rounded-lg flex items-center justify-center border border-navy-700">
                {cell === -1 ? <span className="text-slate-600 text-2xl">?</span> : <CellShape code={cell} size={72} />}
              </div>
            )))}
          </div>
          <div className="grid grid-cols-4 gap-3">
            {item.options.map((opt, i) => (
              <button key={i} onClick={() => selectMatrixAnswer(i)} className="w-full aspect-square bg-navy-800 rounded-lg flex items-center justify-center border border-navy-700 hover:border-amber-500/50 hover:bg-navy-750 transition-colors">
                <CellShape code={opt[0]} size={56} />
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (phase === "digitspan") {
    return (
      <div className="min-h-screen bg-navy-950 flex items-center justify-center px-4">{langToggle}
        <div className="max-w-sm w-full text-center">
          <div className="text-xs text-slate-500 mb-2">{t.workingMemory} · {digitBackward ? t.backward : t.forward}</div>
          <div className="text-xs text-slate-500 mb-8">{t.length}: {digitLen} | {t.streak}: {digitFailStreak}/2</div>
          {digitPhase === "show" ? (
            <div className="text-6xl font-mono font-bold text-white tracking-widest">
              {digits.map((d, i) => <span key={i} className={i === digits.length - 1 ? "text-amber-400" : ""}>{d}</span>)}
            </div>
          ) : (
            <div>
              <p className="text-slate-400 text-sm mb-4">{digitBackward ? t.enterReverse : t.enterSequence}</p>
              <input
                autoFocus
                type="text"
                value={digitInput}
                onChange={(e) => setDigitInput(e.target.value.replace(/\D/g, ""))}
                onKeyDown={(e) => { if (e.key === "Enter" && digitInput.length === digitLen) submitDigits(); }}
                className="w-full px-4 py-3 rounded-lg bg-navy-800 border border-navy-700 text-white text-center text-2xl font-mono tracking-widest focus:outline-none focus:border-amber-500"
                maxLength={digitLen}
              />
              <button onClick={submitDigits} disabled={digitInput.length !== digitLen} className="mt-4 px-6 py-2 rounded-lg bg-amber-500 text-black text-sm font-semibold hover:bg-amber-400 disabled:opacity-30 transition-colors">{t.submit}</button>
            </div>
          )}
        </div>
      </div>
    );
  }

  if (phase === "symbol") {
    const item = symbolItems[symIdx];
    return (
      <div className="min-h-screen bg-navy-950 flex items-center justify-center px-4">{langToggle}
        <div className="max-w-md w-full text-center">
          <div className="flex items-center justify-between mb-4 text-xs text-slate-500">
            <span>{t.processingSpeed}</span>
            <span>{symIdx + 1}/{symbolItems.length}</span>
            <span className="text-amber-400 font-mono">{symTimer}s</span>
          </div>
          <div className="w-full h-1 bg-navy-850/50 rounded-full mb-8"><div className="h-full bg-amber-500 rounded-full" style={{ width: ((symIdx / symbolItems.length) * 100) + "%" }} /></div>
          <div className="text-4xl font-mono font-bold text-white mb-8 tracking-widest">{item.left}</div>
          <div className="text-4xl font-mono font-bold text-white mb-10 tracking-widest">{item.right}</div>
          <div className="flex gap-4 justify-center">
            <button onClick={() => answerSymbol(true)} className="px-8 py-3 rounded-lg bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 hover:bg-emerald-500/30 text-sm font-semibold transition-colors">{t.same}</button>
            <button onClick={() => answerSymbol(false)} className="px-8 py-3 rounded-lg bg-red-500/20 text-red-400 border border-red-500/30 hover:bg-red-500/30 text-sm font-semibold transition-colors">{t.different}</button>
          </div>
        </div>
      </div>
    );
  }

  if (phase === "verbal") {
    const item = verbalItems[verbalIdx];
    return (
      <div className="min-h-screen bg-navy-950 flex items-center justify-center px-4">{langToggle}
        <div className="max-w-xl w-full">
          <div className="flex items-center justify-between mb-4 text-xs text-slate-500"><span>{t.verbal}</span><span>{verbalIdx + 1}/{verbalItems.length}</span></div>
          <div className="w-full h-1 bg-navy-850/50 rounded-full mb-8"><div className="h-full bg-amber-500 rounded-full" style={{ width: ((verbalIdx / verbalItems.length) * 100) + "%" }} /></div>
          <p className="text-sm text-slate-300 mb-6">{item.prompt}</p>
          <div className="space-y-2">
            {item.options.map((opt, i) => (
              <button key={i} onClick={() => selectVerbalAnswer(i)} className="w-full text-left px-4 py-3 rounded-lg border border-slate-600 bg-navy-900 text-slate-300 hover:border-amber-500/50 text-sm transition-colors">{opt}</button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (phase === "numerical") {
    const item = numericalItems[numericalIdx];
    return (
      <div className="min-h-screen bg-navy-950 flex items-center justify-center px-4">{langToggle}
        <div className="max-w-xl w-full">
          <div className="flex items-center justify-between mb-4 text-xs text-slate-500"><span>{t.numerical}</span><span>{numericalIdx + 1}/{numericalItems.length}</span></div>
          <div className="w-full h-1 bg-navy-850/50 rounded-full mb-8"><div className="h-full bg-amber-500 rounded-full" style={{ width: ((numericalIdx / numericalItems.length) * 100) + "%" }} /></div>
          <p className="text-sm text-slate-300 mb-6">{item.prompt}</p>
          <div className="space-y-2">
            {item.options.map((opt, i) => (
              <button key={i} onClick={() => selectNumericalAnswer(i)} className="w-full text-left px-4 py-3 rounded-lg border border-slate-600 bg-navy-900 text-slate-300 hover:border-amber-500/50 text-sm transition-colors">{opt}</button>
            ))}
          </div>
        </div>
      </div>
    );
  }
  return null;
}
