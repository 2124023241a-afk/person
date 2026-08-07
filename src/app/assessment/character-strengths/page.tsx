"use client";

import Link from "next/link";
import AppHeader from "@/components/app-header";
import AssessmentInfoSection from "@/components/assessment-info-section";
import { CHARACTER_STRENGTHS_INFO } from "@/lib/assessment-info";
import { characterStrengthsDimensions } from "@/lib/questions/character-strengths";
import { useI18n } from "@/lib/i18n";
import { ArrowRight, Sparkles } from "lucide-react";

const zh = {
  back: "返回",
  title: "品格优势测评",
  sub: "发现你最容易发挥的 24 项品格优势，把“我很擅长什么”变成可以刻意练习的行动。",
  dims: "24 项品格优势",
  meta1: "50 道自评题（含 2 道注意力校验），约 8 分钟。",
  meta2: "结果用于自我反思、目标设定和成长规划，不是招聘或诊断工具。",
  start: "开始测评",
};

const en: typeof zh = {
  back: "Back",
  title: "Character Strengths",
  sub: "Discover the 24 strengths you rely on most, then turn them into actions you can practice on purpose.",
  dims: "24 Character Strengths",
  meta1: "50 self-report items including 2 attention checks. Approximately 8 minutes.",
  meta2: "Results support self-reflection, goal setting, and growth planning. Not a hiring or diagnostic tool.",
  start: "Start Assessment",
};

const ja: typeof zh = {
  back: "戻る",
  title: "品格の強み",
  sub: "頼りにしている24の強みを見つけ、意図的に伸ばせる行動に変えます。",
  dims: "24の品格強み",
  meta1: "自己報告50項目（注意チェック2項目含む）。約8分。",
  meta2: "自己反省・目標設定・成長計画に活用します。採用や診断には使用しません。",
  start: "テストを始める",
};

export default function CharacterStrengthsIntro() {
  const t = useI18n(zh, en, ja);
  const zhMode = t === zh;
  const dims = characterStrengthsDimensions.map((d) => ({ key: d.key, main: zhMode ? d.labelZh : d.label, sub: zhMode ? d.label : d.labelZh }));

  return (
    <div className="min-h-screen bg-navy-950 text-white">
      <AppHeader showUser backTo="/dashboard" backLabel={t.back} />
      <main className="max-w-3xl mx-auto px-8 py-12">
        <h1 className="text-2xl font-bold mb-3">{t.title}</h1>
        <p className="text-slate-300 mb-8 text-sm">{t.sub}</p>
        <div className="p-6 rounded-xl bg-navy-900 border border-navy-800 mb-8">
          <h2 className="font-semibold text-sm mb-4 flex items-center gap-2"><Sparkles className="w-4 h-4 text-amber-400" />{t.dims}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {dims.map((d) => (
              <div key={d.key} className="flex items-start gap-2 text-sm">
                <span className="w-2 h-2 rounded-full bg-amber-400 mt-1.5 shrink-0" />
                <div><span className="font-medium text-slate-100">{d.main}</span><span className="text-slate-400 ml-2 text-xs">{d.sub}</span></div>
              </div>
            ))}
          </div>
        </div>
        <div className="text-sm text-slate-400 mb-8 space-y-2">
          <p>{t.meta1}</p>
          <p>{t.meta2}</p>
        </div>
        <AssessmentInfoSection info={CHARACTER_STRENGTHS_INFO} />
        <Link href="/assessment/character-strengths/take" className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-amber-500 text-white text-sm font-semibold hover:bg-amber-400 transition-colors">{t.start}<ArrowRight className="w-4 h-4" /></Link>
      </main>
    </div>
  );
}
