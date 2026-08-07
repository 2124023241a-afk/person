"use client";

import Link from "next/link";
import AppHeader from "@/components/app-header";
import AssessmentInfoSection from "@/components/assessment-info-section";
import { EQ_INFO } from "@/lib/assessment-info";
import { eqDimensions } from "@/lib/questions/eq";
import { useI18n, useLang } from "@/lib/i18n";
import { ArrowRight } from "lucide-react";

const zh = {
  back: "返回",
  title: "情绪与社交能力测评",
  sub: "衡量自我觉察、情绪调节、同理心、沟通、冲突处理与合作影响 6 项现实关键能力。",
  dims: "6 项能力",
  meta1: "30 道自评题，约 6 分钟。",
  meta2: "凭近期真实表现作答，能力会随练习提升。",
  start: "开始测评",
};

const en: typeof zh = {
  back: "Back",
  title: "Emotional & Social Competence",
  sub: "Measures six real-world skills: self-awareness, emotion regulation, empathy, communication, conflict resolution, and collaboration.",
  dims: "6 Skills",
  meta1: "30 self-report items. Approximately 6 minutes.",
  meta2: "Answer based on your recent real behavior. Skills improve with practice.",
  start: "Start Assessment",
};

const ja: typeof zh = {
  back: "戻る",
  title: "感情的・社会的コンピテンス",
  sub: "自己認識、感情調整、共感、コミュニケーション、対立解決、協働の6つの実践スキルを測定します。",
  dims: "6つのスキル",
  meta1: "30の自己報告項目。所要時間は約6分。",
  meta2: "最近の実際の行動に基づいて回答してください。スキルは練習で向上します。",
  start: "検査を開始",
};

export default function EQIntro() {
  const t = useI18n(zh, en, ja);
  const zhMode = t === zh;
  const { lang } = useLang();
  const jaMode = lang === "ja";
  const dims = eqDimensions.map((d) => ({ key: d.key, main: jaMode ? d.labelJa : zhMode ? d.labelZh : d.label, sub: jaMode ? "" : zhMode ? d.label : d.labelZh }));

  return (
    <div className="min-h-screen bg-navy-950 text-white">
      <AppHeader showUser backTo="/dashboard" backLabel={t.back} />
      <main className="max-w-3xl mx-auto px-8 py-12">
        <h1 className="text-2xl font-bold mb-3">{t.title}</h1>
        <p className="text-slate-300 mb-8 text-sm">{t.sub}</p>
        <div className="p-6 rounded-xl bg-navy-900 border border-navy-800 mb-8">
          <h2 className="font-semibold text-sm mb-4">{t.dims}</h2>
          <div className="grid grid-cols-2 gap-3">
            {dims.map((d) => (
              <div key={d.key} className="flex items-start gap-2 text-sm">
                <span className="w-2 h-2 rounded-full bg-cyan-400 mt-1.5 shrink-0" />
                <div><span className="font-medium text-slate-100">{d.main}</span>{d.sub && <span className="text-slate-400 ml-2 text-xs">{d.sub}</span>}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="text-sm text-slate-400 mb-8 space-y-2">
          <p>{t.meta1}</p>
          <p>{t.meta2}</p>
        </div>
        <AssessmentInfoSection info={EQ_INFO} />
        <Link href="/assessment/eq/take" className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-cyan-500 text-white text-sm font-semibold hover:bg-cyan-400 transition-colors">{t.start}<ArrowRight className="w-4 h-4" /></Link>
      </main>
    </div>
  );
}
