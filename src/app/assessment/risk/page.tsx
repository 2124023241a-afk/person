"use client";

import Link from "next/link";
import AppHeader from "@/components/app-header";
import AssessmentInfoSection from "@/components/assessment-info-section";
import { RISK_INFO } from "@/lib/assessment-info";
import { useI18n } from "@/lib/i18n";
import { ArrowRight } from "lucide-react";

const zh = {
  back: "返回",
  title: "多领域风险态度",
  sub: "分领域测量你对财务、健康、休闲、社交与道德风险的接受度。",
  meta1: "20 道改编可能性题，约 5 分钟。",
  meta2: "按真实生活中的第一反应作答。",
  start: "开始评估",
};

const en: typeof zh = {
  back: "Back",
  title: "Multi-Domain Risk Attitude",
  sub: "Measures how much risk you accept across financial, health, recreation, social, and ethical domains.",
  meta1: "20 adapted likelihood items. Approximately 5 minutes.",
  meta2: "Answer with your real first reaction.",
  start: "Start Assessment",
};

export default function RiskIntro() {
  const t = useI18n(zh, en);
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
        <AssessmentInfoSection info={RISK_INFO} />
        <div className="flex justify-center"><Link href="/assessment/risk/take" className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-orange-500 text-white text-sm font-semibold hover:bg-orange-400 transition-colors">{t.start}<ArrowRight className="w-4 h-4" /></Link></div>
      </main>
    </div>
  );
}
