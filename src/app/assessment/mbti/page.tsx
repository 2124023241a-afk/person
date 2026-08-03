"use client";

import Link from "next/link";
import AppHeader from "@/components/app-header";
import AssessmentInfoSection from "@/components/assessment-info-section";
import { MBTI_INFO } from "@/lib/assessment-info";
import { useI18n } from "@/lib/i18n";
import { ArrowRight } from "lucide-react";

const zh = {
  back: "返回",
  title: "MBTI 偏好测试",
  sub: "了解你的能量来源、信息获取、决策方式与生活节奏偏好，作为自我反思和职业探索的补充。",
  dims: "四组偏好",
  meta1: "64 道陈述题，约 12-15 分钟。",
  meta2: "凭第一直觉作答：MBTI 描述偏好，不衡量能力，也没有好坏。",
  start: "开始测试",
};

const en: typeof zh = {
  back: "Back",
  title: "MBTI Preference Test",
  sub: "Explore your preferences for energy, information, decision-making, and lifestyle rhythm as a complement to self-reflection and career exploration.",
  dims: "Four Preference Pairs",
  meta1: "64 statements. Approximately 12-15 minutes.",
  meta2: "Answer with your first instinct: MBTI describes preferences, not abilities, and there are no good or bad types.",
  start: "Start Test",
};

const pairsZh = [
  { key: "EI", main: "外向 / 内向", sub: "能量来源" },
  { key: "SN", main: "感觉 / 直觉", sub: "信息获取" },
  { key: "TF", main: "思考 / 情感", sub: "决策方式" },
  { key: "JP", main: "判断 / 知觉", sub: "生活节奏" },
];

const pairsEn = [
  { key: "EI", main: "Extraversion / Introversion", sub: "Energy source" },
  { key: "SN", main: "Sensing / Intuition", sub: "Information intake" },
  { key: "TF", main: "Thinking / Feeling", sub: "Decision style" },
  { key: "JP", main: "Judging / Perceiving", sub: "Lifestyle rhythm" },
];

export default function MBTIIntro() {
  const t = useI18n(zh, en);
  const zhMode = t === zh;
  const pairs = zhMode ? pairsZh : pairsEn;

  return (
    <div className="min-h-screen bg-navy-950 text-white">
      <AppHeader showUser backTo="/dashboard" backLabel={t.back} />
      <main className="max-w-3xl mx-auto px-8 py-12">
        <h1 className="text-2xl font-bold mb-3">{t.title}</h1>
        <p className="text-slate-300 mb-8 text-sm">{t.sub}</p>
        <div className="p-6 rounded-xl bg-navy-900 border border-navy-800 mb-8">
          <h2 className="font-semibold text-sm mb-4">{t.dims}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {pairs.map((d) => (
              <div key={d.key} className="flex items-start gap-2 text-sm">
                <span className="w-2 h-2 rounded-full bg-purple-400 mt-1.5 shrink-0" />
                <div><span className="font-medium text-slate-100">{d.main}</span><span className="text-slate-400 ml-2 text-xs">{d.sub}</span></div>
              </div>
            ))}
          </div>
        </div>
        <div className="text-sm text-slate-400 mb-8 space-y-2">
          <p>{t.meta1}</p>
          <p>{t.meta2}</p>
        </div>
        <AssessmentInfoSection info={MBTI_INFO} />
        <Link href="/assessment/mbti/take" className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-purple-500 text-white text-sm font-semibold hover:bg-purple-400 transition-colors">{t.start}<ArrowRight className="w-4 h-4" /></Link>
      </main>
    </div>
  );
}
