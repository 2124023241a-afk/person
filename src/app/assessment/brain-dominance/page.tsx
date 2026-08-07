"use client";

import Link from "next/link";
import AppHeader from "@/components/app-header";
import AssessmentInfoSection from "@/components/assessment-info-section";
import { BRAIN_DOMINANCE_INFO } from "@/lib/assessment-info";
import { useI18n } from "@/lib/i18n";
import { ArrowRight, Brain } from "lucide-react";

const zh = {
  back: "返回",
  title: "左右脑优势风格",
  sub: "一个有趣的自我画像：你的日常思维更偏逻辑条理，还是更偏直觉创意？",
  meta1: "12 道自评题，约 3 分钟。",
  meta2: "凭第一印象作答，没有对错，也不是科学诊断。",
  start: "开始测试",
};

const en: typeof zh = {
  back: "Back",
  title: "Brain Dominance Style",
  sub: "A playful self-portrait: does your everyday thinking lean toward logic and order, or intuition and creativity?",
  meta1: "12 self-report items. Approximately 3 minutes.",
  meta2: "Answer with your first impression. There are no right answers and this is not a scientific diagnosis.",
  start: "Start Test",
};

const ja: typeof zh = {
  back: "戻る",
  title: "右脳・左脳スタイル",
  sub: "遊び心のある自己分析：日常の思考は論理と秩序に寄っていますか、それとも直感と創造性に寄っていますか？",
  meta1: "12の自己報告項目。所要時間は約3分。",
  meta2: "最初の印象で答えてください。正解はなく、科学的診断ではありません。",
  start: "テストを開始",
};

export default function BrainDominanceIntro() {
  const t = useI18n(zh, en, ja);
  return (
    <div className="min-h-screen bg-navy-950 text-white">
      <AppHeader showUser backTo="/dashboard" backLabel={t.back} />
      <main className="max-w-3xl mx-auto px-4 sm:px-6 py-12">
        <div className="mb-6 flex justify-center"><div className="w-14 h-14 rounded-2xl bg-purple-500/15 text-purple-400 border border-purple-500/25 flex items-center justify-center"><Brain className="w-7 h-7" /></div></div>
        <h1 className="text-3xl font-bold mb-3 text-center">{t.title}</h1>
        <p className="text-slate-300 mb-8 text-base text-center leading-relaxed">{t.sub}</p>
        <div className="text-sm text-slate-400 mb-8 space-y-2 text-center">
          <p>{t.meta1}</p>
          <p>{t.meta2}</p>
        </div>
        <AssessmentInfoSection info={BRAIN_DOMINANCE_INFO} />
        <div className="flex justify-center"><Link href="/assessment/brain-dominance/take" className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-purple-500 text-white text-sm font-semibold hover:bg-purple-400 transition-colors">{t.start}<ArrowRight className="w-4 h-4" /></Link></div>
      </main>
    </div>
  );
}
