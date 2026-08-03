"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import AssessmentInfoSection from "@/components/assessment-info-section";
import { COGNITIVE_INFO } from "@/lib/assessment-info";
import { LangToggle, useI18n } from "@/lib/i18n";
import { useAuth } from "@/components/providers";
import { ArrowRight } from "lucide-react";

const RETEST_WINDOW_DAYS = 30;

const zh = {
  back: "返回",
  title: "认知能力测评",
  sub: "三个互动子测验，测量逻辑推理、工作记忆与加工速度。",
  retakeClear: "现在可以复测",
  retakeWait: "建议稍后再测，以保证对比公平",
  retakeText: "上次完成于 {d}。重复作答会产生练习效应、可能虚高分数，因此我们建议在上次完成 30 天后（{w} 之后）再测。",
  proHint: "Pro 无限重测",
  logic: "逻辑推理",
  logicDesc: "24 道矩阵规律题，在 3×3 方格中找出缺失的一块。每题 45 秒。",
  memory: "工作记忆",
  memoryDesc: "数字广度测试：按递增长度正向回忆数字序列，难度自适应。",
  speed: "加工速度",
  speedDesc: "24 道快速符号比较题，判断两组符号是否相同。每题 3 秒。",
  time: "总时长约 15-20 分钟。",
  note: "本测评客观测量认知表现。请尽可能准确地作答。",
  start: "开始认知测评",
};

const en: typeof zh = {
  back: "Back",
  title: "Cognitive Ability Assessment",
  sub: "Three interactive subtests measuring logical reasoning, working memory, and processing speed.",
  retakeClear: "You are clear to retake",
  retakeWait: "Wait before retaking for a fair comparison",
  retakeText: "Last completed {d}. Practice effects can inflate scores on repeated attempts, so we recommend waiting until {w} ({n} days after your last attempt) before retaking.",
  proHint: "Unlimited retakes with Pro",
  logic: "Logical Reasoning",
  logicDesc: "24 matrix pattern puzzles. Identify the missing piece in each 3x3 grid. 45 seconds per item.",
  memory: "Working Memory",
  memoryDesc: "Digit span test. Recall sequences of numbers forward, with increasing length. Adaptive difficulty.",
  speed: "Processing Speed",
  speedDesc: "24 rapid symbol comparisons. Determine if two symbol strings match. 3 seconds per item.",
  time: "Total time: approximately 15-20 minutes.",
  note: "This assessment measures cognitive performance objectively. Answer as accurately as you can.",
  start: "Start Cognitive Assessment",
};

export default function CognitiveIntro() {
  const t = useI18n(zh, en);
  const { user } = useAuth();
  const isPro = user?.plan === "pro";
  const [lastAttempt, setLastAttempt] = useState<{ createdAt: string } | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/assessment/cognitive/latest")
      .then(r => (r.ok ? r.json() : null))
      .then(d => { if (!cancelled && d && d.current) setLastAttempt(d.current); })
      .catch(() => {});
    return () => { cancelled = true; };
  }, []);

  const lastDate = lastAttempt ? new Date(lastAttempt.createdAt) : null;
  const waitUntil = lastDate ? new Date(lastDate.getTime() + RETEST_WINDOW_DAYS * 86400000) : null;
  const canRetake = isPro || (waitUntil ? new Date() >= waitUntil : true);
  const fmt = (d: Date) => d.toLocaleDateString();

  return (
    <div className="min-h-screen bg-navy-950 text-white">
      <header className="flex items-center justify-between px-8 py-4 max-w-3xl mx-auto border-b border-navy-800">
        <Link href="/dashboard" className="text-sm text-slate-400 hover:text-slate-200">{t.back}</Link>
        <LangToggle />
      </header>
      <main className="max-w-3xl mx-auto px-8 py-12">
        <h1 className="text-2xl font-bold mb-3">{t.title}</h1>
        <p className="text-slate-300 mb-8">{t.sub}</p>

        {lastDate && (
          <div className={"mb-8 rounded-lg border p-4 text-xs leading-relaxed " + (canRetake ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-400/90" : "bg-amber-500/10 border-amber-500/20 text-amber-400/90")}>
            <p className="font-medium mb-0.5">{canRetake ? t.retakeClear : t.retakeWait}</p>
            <p>{t.retakeText.replace("{d}", fmt(lastDate)).replace("{w}", waitUntil ? fmt(waitUntil) : "").replace("{n}", String(RETEST_WINDOW_DAYS))}</p>
          </div>
        )}

        <div className="space-y-4 mb-8">
          <div className="p-5 rounded-xl bg-navy-900 border border-navy-800">
            <h3 className="font-semibold text-sm mb-1">{t.logic}</h3>
            <p className="text-xs text-slate-400">{t.logicDesc}</p>
          </div>
          <div className="p-5 rounded-xl bg-navy-900 border border-navy-800">
            <h3 className="font-semibold text-sm mb-1">{t.memory}</h3>
            <p className="text-xs text-slate-400">{t.memoryDesc}</p>
          </div>
          <div className="p-5 rounded-xl bg-navy-900 border border-navy-800">
            <h3 className="font-semibold text-sm mb-1">{t.speed}</h3>
            <p className="text-xs text-slate-400">{t.speedDesc}</p>
          </div>
        </div>

        <div className="text-xs text-slate-400 mb-8 space-y-1">
          <p>{t.time}</p>
          <p>{t.note}</p>
        </div>

        <AssessmentInfoSection info={COGNITIVE_INFO} />
        {canRetake ? (
          <Link href="/assessment/cognitive/take" className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-amber-500 text-black font-semibold hover:bg-amber-400 transition-colors">{t.start}<ArrowRight className="w-4 h-4" /></Link>
        ) : (
          <span className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-amber-500/15 text-amber-400/70 font-semibold cursor-not-allowed">{t.start}</span>
        )}
        {!canRetake && (
          <Link href="/pricing" className="ml-3 text-xs text-pink-400 hover:text-pink-300">{t.proHint}</Link>
        )}
      </main>
    </div>
  );
}
