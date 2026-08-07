"use client";

import { Sparkles } from "lucide-react";

export interface ReportSummaryItem {
  label: string;
  value: string;
  tone?: "good" | "warn" | "info";
}

export default function ReportSummary({
  title,
  items,
  note,
}: {
  title: string;
  items: ReportSummaryItem[];
  note?: string;
}) {
  const toneClass = (tone?: string) =>
    tone === "good" ? "text-emerald-400" :
    tone === "warn" ? "text-amber-400" :
    "text-slate-200";
  return (
    <section className="mq-surface mb-8 rounded-2xl p-5">
      <div className="flex items-center gap-2 mb-4">
        <Sparkles className="w-4 h-4 text-indigo-400" />
        <h2 className="text-sm font-semibold">{title}</h2>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {items.map((item) => (
          <div key={item.label} className="mq-surface rounded-xl p-3.5">
            <p className="text-[10px] text-slate-500 mb-1">{item.label}</p>
            <p className={"text-xs leading-relaxed break-words " + toneClass(item.tone)}>{item.value}</p>
          </div>
        ))}
      </div>
      {note && <p className="text-[10px] text-slate-500 mt-3">{note}</p>}
    </section>
  );
}
