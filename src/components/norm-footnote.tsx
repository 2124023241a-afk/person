"use client";

import { useI18n } from "@/lib/i18n";
import type { NormInfo } from "@/lib/norms";
import { Info } from "lucide-react";

const zh = {
  sample: "百分位基于平台内 {n} 份已完成样本计算，样本会随使用持续更新。",
  theoretical: "百分位当前使用理论参照模型（非真实人群常模）。平台样本达到 20 份后，将自动切换到平台内样本常模。",
};

const en: typeof zh = {
  sample: "Percentiles are computed from {n} completed in-app samples and update as usage grows.",
  theoretical: "Percentiles currently use a theoretical reference model, not a real population norm. Once the platform reaches 20 completed samples, they switch to in-app sample norms automatically.",
};

export default function NormFootnote({ norm }: { norm?: NormInfo }) {
  const t = useI18n(zh, en);
  if (!norm) return null;
  return (
    <p className="mt-3 flex items-start gap-2 text-[11px] text-slate-500 leading-relaxed">
      <Info className="w-3.5 h-3.5 shrink-0 mt-0.5" />
      {norm.source === "sample" ? t.sample.replace("{n}", String(norm.sampleSize)) : t.theoretical}
    </p>
  );
}
