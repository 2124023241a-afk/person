"use client";

import Link from "next/link";
import AppHeader from "@/components/app-header";
import AssessmentInfoSection from "@/components/assessment-info-section";
import { RESILIENCE_INFO } from "@/lib/assessment-info";
import { resilienceDimensions } from "@/lib/questions/resilience";
import { useI18n } from "@/lib/i18n";
import { ArrowRight } from "lucide-react";

const zh = {
  back: "返回",
  title: "成长韧性档案",
  sub: "测量成长心态、学习敏捷、心理韧性与坚毅坚持，看看你如何学习、恢复并坚持长期目标。",
  dims: "4 项维度",
  meta1: "30 道自评题（含 2 道注意力校验），约 6 分钟。",
  meta2: "按近三个月的真实想法作答，结果用于制定更具体的成长计划。",
  start: "开始测评",
};

const en: typeof zh = {
  back: "Back",
  title: "Growth & Resilience Profile",
  sub: "Measures growth mindset, learning agility, resilience, and perseverance - how you learn, recover, and stay committed to long-term goals.",
  dims: "4 Dimensions",
  meta1: "30 self-report items including 2 attention checks. Approximately 6 minutes.",
  meta2: "Answer based on your real thoughts over the last three months. Results feed a concrete growth plan.",
  start: "Start Assessment",
};

export default function ResilienceIntro() {
  const t = useI18n(zh, en);
  const zhMode = t === zh;
  const dims = resilienceDimensions.map((d) => ({ key: d.key, main: zhMode ? d.labelZh : d.label, sub: zhMode ? d.label : d.labelZh }));

  return (
    <div className="min-h-screen bg-navy-950 text-white">
      <AppHeader showUser backTo="/dashboard" backLabel={t.back} />
      <main className="max-w-3xl mx-auto px-8 py-12">
        <h1 className="text-2xl font-bold mb-3">{t.title}</h1>
        <p className="text-slate-300 mb-8 text-sm">{t.sub}</p>
        <div className="p-6 rounded-xl bg-navy-900 border border-navy-800 mb-8">
          <h2 className="font-semibold text-sm mb-4">{t.dims}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {dims.map((d) => (
              <div key={d.key} className="flex items-start gap-2 text-sm">
                <span className="w-2 h-2 rounded-full bg-emerald-400 mt-1.5 shrink-0" />
                <div><span className="font-medium text-slate-100">{d.main}</span><span className="text-slate-400 ml-2 text-xs">{d.sub}</span></div>
              </div>
            ))}
          </div>
        </div>
        <div className="text-sm text-slate-400 mb-8 space-y-2">
          <p>{t.meta1}</p>
          <p>{t.meta2}</p>
        </div>
        <AssessmentInfoSection info={RESILIENCE_INFO} />
        <Link href="/assessment/resilience/take" className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-emerald-500 text-white text-sm font-semibold hover:bg-emerald-400 transition-colors">{t.start}<ArrowRight className="w-4 h-4" /></Link>
      </main>
    </div>
  );
}
