"use client";

import Link from "next/link";
import AppHeader from "@/components/app-header";
import AssessmentInfoSection from "@/components/assessment-info-section";
import { DISC_INFO } from "@/lib/assessment-info";
import { useI18n } from "@/lib/i18n";
import { ArrowRight } from "lucide-react";

const zh = {
  back: "返回",
  title: "工作风格测评",
  sub: "DISC 风格四型：支配、影响、稳健、谨慎。用于了解你在团队里的沟通与协作偏好。",
  meta1: "24 道二选一 · 约 5 分钟",
  meta2: "按“更像你”的选择作答，不要选“应该像你”。",
  start: "开始测评",
};

const en: typeof zh = {
  back: "Back",
  title: "Workplace Behavior Style",
  sub: "DISC-style styles: Dominance, Influence, Steadiness, Conscientiousness. Understand your communication and collaboration preferences in teams.",
  meta1: "24 forced-choice pairs · about 5 minutes",
  meta2: "Choose what is more like you, not what you think you should be.",
  start: "Start Assessment",
};

const ja: typeof zh = {
  back: "戻る",
  title: "職場の行動スタイル",
  sub: "DISCスタイル：支配・影響・安定・慎重。チームでのコミュニケーションと協働の好みを理解します。",
  meta1: "24問の二択・約5分",
  meta2: "「自分に近い方」を選んでください。「あるべき姿」ではなく。",
  start: "評価を始める",
};

export default function DiscIntro() {
  const t = useI18n(zh, en, ja);
  return (
    <div className="min-h-screen bg-navy-950 text-white">
      <AppHeader showUser backTo="/dashboard" backLabel={t.back} />
      <main className="max-w-3xl mx-auto px-8 py-12">
        <h1 className="text-2xl font-bold mb-3 text-center">{t.title}</h1>
        <p className="text-slate-300 mb-8 text-base text-center">{t.sub}</p>
        <div className="text-sm text-slate-400 mb-8 space-y-2 text-center">
          <p>{t.meta1}</p>
          <p>{t.meta2}</p>
        </div>
        <AssessmentInfoSection info={DISC_INFO} />
        <div className="flex justify-center"><Link href="/assessment/disc/take" className="mq-primary-btn px-6 py-3">{t.start}<ArrowRight className="w-4 h-4" /></Link></div>
      </main>
    </div>
  );
}
