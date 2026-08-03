"use client";

import Link from "next/link";
import { useI18n } from "@/lib/i18n";
import { ArrowRight, Crown } from "lucide-react";

const zh = {
  title: "Pro 专属：完整成长计划与深度建议",
  desc: "解锁 30 天成长计划、综合报告完整行动建议、单报告深度推荐与无限重测。",
  cta: "查看 Pro 方案",
};

const en: typeof zh = {
  title: "Pro: Full Growth Plan & Deep Advice",
  desc: "Unlock the 30-day growth plan, complete integrated advice, deep report recommendations, and unlimited retakes.",
  cta: "View Pro plans",
};

export default function ProUpsellBanner() {
  const t = useI18n(zh, en);
  return (
    <div className="flex flex-wrap items-center justify-between gap-4 p-5 rounded-xl border border-pink-500/25 bg-gradient-to-r from-pink-500/10 via-rose-500/5 to-transparent">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-lg bg-pink-500/15 text-pink-400 flex items-center justify-center"><Crown className="w-5 h-5" /></div>
        <div>
          <h3 className="text-sm font-semibold">{t.title}</h3>
          <p className="text-xs text-slate-400 mt-0.5">{t.desc}</p>
        </div>
      </div>
      <Link href="/pricing" className="inline-flex items-center gap-1.5 text-xs px-4 py-2 rounded-lg bg-pink-500 text-white font-semibold hover:bg-pink-400 transition-colors">
        {t.cta}<ArrowRight className="w-3.5 h-3.5" />
      </Link>
    </div>
  );
}
