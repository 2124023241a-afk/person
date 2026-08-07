"use client";

/* eslint-disable react-hooks/purity */

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import AppHeader from "@/components/app-header";
import { showToast } from "@/lib/toast";
import { useI18n, useLang } from "@/lib/i18n";
import { LAB_COLORS, REASONING_ITEMS } from "@/lib/questions/cognitive-lab";
import { ArrowRight, CheckCircle2 } from "lucide-react";

const zh = {
  back: "返回",
  title: "认知实验室",
  stage1: "1. 执行控制",
  stage2: "2. 持续注意",
  stage3: "3. 抽象推理",
  stroopInstruction: "点击与文字颜色相同的按钮，不要看文字意思。",
  stroopStart: "开始 Stroop",
  sartInstruction: "看到除 3 以外的数字就点「回应」；看到 3 不要点。",
  sartRespond: "回应",
  sartStart: "开始 SART",
  reasonInstruction: "选择序列中下一个数。",
  reasonStart: "开始推理",
  submitting: "提交中...",
  submitFailed: "任务尚未完成，请完成全部阶段。",
  doneTitle: "任务完成",
  doneScore: "综合表现分",
  viewReport: "查看报告",
  retake: "再测一次",
};

const en: typeof zh = {
  back: "Lab",
  title: "Cognitive Lab",
  stage1: "1. Executive Control",
  stage2: "2. Sustained Attention",
  stage3: "3. Abstract Reasoning",
  stroopInstruction: "Click the button that matches the ink color. Ignore the word meaning.",
  stroopStart: "Start Stroop",
  sartInstruction: "Press Respond for every digit except 3. Do not respond to 3.",
  sartRespond: "Respond",
  sartStart: "Start SART",
  reasonInstruction: "Choose the next number in the sequence.",
  reasonStart: "Start Reasoning",
  submitting: "Submitting...",
  submitFailed: "Tasks are not complete. Finish every stage.",
  doneTitle: "Tasks Complete",
  doneScore: "Overall performance",
  viewReport: "View Report",
  retake: "Try Again",
};

const ja: typeof zh = {
  back: "ラボ",
  title: "認知ラボ",
  stage1: "1. 実行制御",
  stage2: "2. 持続的注意",
  stage3: "3. 抽象推理",
  stroopInstruction: "文字の意味ではなく、インクの色に合うボタンを押してください。",
  stroopStart: "Stroopを開始",
  sartInstruction: "3以外の数字では「応答」を押してください。3では押さないでください。",
  sartRespond: "応答",
  sartStart: "SARTを開始",
  reasonInstruction: "数列の次に来る数を選んでください。",
  reasonStart: "推理を開始",
  submitting: "送信中...",
  submitFailed: "タスクが未完了です。すべての段階を終えてください。",
  doneTitle: "タスク完了",
  doneScore: "総合パフォーマンス",
  viewReport: "レポートを見る",
  retake: "もう一度",
};

const colorCss: Record<string, string> = {
  red: "#ef4444",
  blue: "#3b82f6",
  green: "#22c55e",
  yellow: "#eab308",
};

function createStroopTrials() {
  let seed = 42;
  const rnd = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  return Array.from({ length: 12 }, (_, i) => {
    const word = Math.floor(rnd() * 4);
    const color = i % 2 === 0 ? word : (word + 1 + Math.floor(rnd() * 3)) % 4;
    return { word, color };
  });
}

function createSartDigits() {
  let seed = 7;
  const rnd = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const arr = Array.from({ length: 24 }, () => Math.floor(rnd() * 9) + 1);
  arr[3] = 3;
  arr[10] = 3;
  arr[17] = 3;
  return arr;
}

export default function CognitiveLabTake() {
  const router = useRouter();
  const t = useI18n(zh, en, ja);
  const { lang } = useLang();
  const jaMode = lang === "ja";
  const zhMode = t === zh;
  const [stage, setStage] = useState<"stroop" | "sart" | "reason" | "done">("stroop");
  const [started, setStarted] = useState(false);
  const [stroopIndex, setStroopIndex] = useState(0);
  const [stroopCorrect, setStroopCorrect] = useState(0);
  const [locked, setLocked] = useState(false);
  const [sartIndex, setSartIndex] = useState(0);
  const [sartCommission, setSartCommission] = useState(0);
  const [sartOmission, setSartOmission] = useState(0);
  const [reasonIndex, setReasonIndex] = useState(0);
  const [reasonCorrect, setReasonCorrect] = useState(0);
  const [result, setResult] = useState<number | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const startRef = useRef(0);
  const reasonStartRef = useRef(0);
  const stroopTimes = useRef<number[]>([]);
  const sartTimes = useRef<number[]>([]);

  const stroopTrials = useMemo(() => createStroopTrials(), []);
  const sartDigits = useMemo(() => createSartDigits(), []);

  const label = (i: number) => (jaMode ? LAB_COLORS[i].ja : zhMode ? LAB_COLORS[i].zh : LAB_COLORS[i].en);

  useEffect(() => {
    if (stage === "stroop") startRef.current = performance.now();
  }, [stage, stroopIndex]);

  function handleStroop(colorIdx: number) {
    if (locked) return;
    stroopTimes.current.push(performance.now() - startRef.current);
    if (colorIdx === stroopTrials[stroopIndex].color) setStroopCorrect((c) => c + 1);
    setLocked(true);
    setTimeout(() => {
      if (stroopIndex < 11) {
        setStroopIndex((i) => i + 1);
        setLocked(false);
      } else {
        setStage("sart");
        setSartIndex(0);
        setStarted(false);
      }
    }, 350);
  }

  const advanceSart = useCallback(() => {
    if (sartIndex < 23) {
      setSartIndex((i) => i + 1);
    } else {
      setStage("reason");
      setReasonIndex(0);
      setStarted(false);
      reasonStartRef.current = performance.now();
    }
  }, [sartIndex]);

  useEffect(() => {
    if (stage !== "sart" || !started) return;
    startRef.current = performance.now();
    const timer = setTimeout(() => {
      if (sartDigits[sartIndex] !== 3) setSartOmission((o) => o + 1);
      advanceSart();
    }, 900);
    return () => clearTimeout(timer);
  }, [stage, started, sartIndex, sartDigits, advanceSart]);

  function handleSartRespond() {
    sartTimes.current.push(performance.now() - startRef.current);
    if (sartDigits[sartIndex] === 3) setSartCommission((c) => c + 1);
    advanceSart();
  }

  useEffect(() => {
    if (stage === "reason") reasonStartRef.current = performance.now();
  }, [stage, reasonIndex]);

  function handleReason(optionIdx: number) {
    if (optionIdx === REASONING_ITEMS[reasonIndex].correct) setReasonCorrect((c) => c + 1);
    if (reasonIndex < 5) {
      setReasonIndex((i) => i + 1);
    } else {
      finish();
    }
  }

  async function finish() {
    setSubmitting(true);
    const avg = (arr: number[]) => (arr.length ? Math.round(arr.reduce((a, b) => a + b, 0) / arr.length) : 0);
    const results = {
      stroopCorrect,
      stroopTotal: 12,
      stroopAvgMs: avg(stroopTimes.current),
      sartCommission,
      sartOmission,
      sartTotal: 24,
      sartAvgMs: avg(sartTimes.current),
      reasoningCorrect: reasonCorrect,
      reasoningTotal: 6,
      reasoningTime: Math.round(performance.now() - reasonStartRef.current),
    };
    const res = await fetch("/api/assessment/cognitive-lab", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ results }),
    });
    if (res.ok) {
      const data = await res.json();
      setResult(data.overallScore);
      setStage("done");
    } else {
      showToast(t.submitFailed, "error");
    }
    setSubmitting(false);
  }

  const stageIndex = stage === "stroop" ? 0 : stage === "sart" ? 1 : stage === "reason" ? 2 : 3;

  if (stage === "done") {
    return (
      <div className="min-h-screen bg-navy-950 text-white">
        <AppHeader showUser backTo="/dashboard" backLabel={t.back} />
        <main className="max-w-xl mx-auto px-4 sm:px-6 py-20 text-center">
          <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto mb-4" />
          <h1 className="text-2xl font-semibold mb-2">{t.doneTitle}</h1>
          <p className="text-sm text-slate-400 mb-2">{t.doneScore}</p>
          <p className="text-5xl font-bold text-cyan-400 mb-8">{result ?? "—"}</p>
          <div className="flex justify-center gap-3">
            <button onClick={() => router.push("/report/cognitive-lab/latest")} className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-lg bg-cyan-500 text-white text-sm font-semibold hover:bg-cyan-400 transition-colors">{t.viewReport}<ArrowRight className="w-4 h-4" /></button>
            <button onClick={() => router.push("/assessment/cognitive-lab/take")} className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-lg border border-slate-600 text-slate-300 text-sm hover:bg-slate-800 transition-colors">{t.retake}</button>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-navy-950 text-white">
      <AppHeader showUser backTo="/assessment/cognitive-lab" backLabel={t.back} />
      <main className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
        <h1 className="text-2xl font-semibold mb-6 text-center">{t.title}</h1>
        <div className="flex justify-center gap-2 mb-8">
          {[t.stage1, t.stage2, t.stage3].map((label, i) => (
            <span key={label} className={"text-[10px] px-2.5 py-1 rounded-full border " + (i === stageIndex ? "border-cyan-500/40 bg-cyan-500/10 text-cyan-300" : "border-navy-700/60 text-slate-600")}>{label}</span>
          ))}
        </div>

        {stage === "stroop" && !started && (
          <div className="text-center">
            <p className="text-base text-slate-300 mb-6">{t.stroopInstruction}</p>
            <button onClick={() => setStarted(true)} className="inline-flex items-center gap-1.5 px-6 py-3 rounded-lg bg-cyan-500 text-white text-sm font-semibold hover:bg-cyan-400 transition-colors">{t.stroopStart}<ArrowRight className="w-4 h-4" /></button>
          </div>
        )}

        {stage === "stroop" && started && (
          <div className="text-center">
            <p className="text-xs text-slate-500 mb-8">{stroopIndex + 1} / 12</p>
            <p className="text-6xl font-black mb-10 tracking-wide" style={{ color: colorCss[LAB_COLORS[stroopTrials[stroopIndex].color].key] }}>
              {label(stroopTrials[stroopIndex].word)}
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-xl mx-auto">
              {LAB_COLORS.map((c, i) => (
                <button key={c.key} onClick={() => handleStroop(i)} disabled={locked} className={"h-14 rounded-xl border text-sm font-semibold transition-colors " + (locked ? "opacity-60" : "border-slate-700 text-slate-300 hover:border-cyan-500/50")}>{label(i)}</button>
              ))}
            </div>
          </div>
        )}

        {stage === "sart" && !started && (
          <div className="text-center">
            <p className="text-base text-slate-300 mb-6">{t.sartInstruction}</p>
            <button onClick={() => setStarted(true)} className="inline-flex items-center gap-1.5 px-6 py-3 rounded-lg bg-cyan-500 text-white text-sm font-semibold hover:bg-cyan-400 transition-colors">{t.sartStart}<ArrowRight className="w-4 h-4" /></button>
          </div>
        )}

        {stage === "sart" && started && (
          <div className="text-center">
            <p className="text-xs text-slate-500 mb-8">{sartIndex + 1} / 24</p>
            <p className="text-7xl font-black mb-10">{sartDigits[sartIndex]}</p>
            <button onClick={handleSartRespond} className="px-8 py-3 rounded-xl bg-emerald-500 text-white text-sm font-semibold hover:bg-emerald-400 transition-colors">{t.sartRespond}</button>
          </div>
        )}

        {stage === "reason" && !started && (
          <div className="text-center">
            <p className="text-base text-slate-300 mb-6">{t.reasonInstruction}</p>
            <button onClick={() => setStarted(true)} className="inline-flex items-center gap-1.5 px-6 py-3 rounded-lg bg-cyan-500 text-white text-sm font-semibold hover:bg-cyan-400 transition-colors">{t.reasonStart}<ArrowRight className="w-4 h-4" /></button>
          </div>
        )}

        {stage === "reason" && started && (
          <div className="max-w-xl mx-auto text-center">
            <p className="text-xs text-slate-500 mb-6">{reasonIndex + 1} / 6</p>
            <p className="text-sm text-slate-400 mb-2">{jaMode ? REASONING_ITEMS[reasonIndex].promptJa : zhMode ? REASONING_ITEMS[reasonIndex].promptZh : REASONING_ITEMS[reasonIndex].promptEn}</p>
            <p className="text-4xl font-bold text-cyan-300 mb-8">{REASONING_ITEMS[reasonIndex].sequence}</p>
            <div className="grid grid-cols-2 gap-3">
              {REASONING_ITEMS[reasonIndex].options.map((opt, idx) => (
                <button key={idx} onClick={() => handleReason(idx)} disabled={submitting} className="h-14 rounded-xl border border-slate-700 text-lg font-semibold text-slate-300 hover:border-cyan-500/50 transition-colors">{opt}</button>
              ))}
            </div>
          </div>
        )}

        {submitting && <p className="text-center text-sm text-slate-500 mt-8">{t.submitting}</p>}
      </main>
    </div>
  );
}
