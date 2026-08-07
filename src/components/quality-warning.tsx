"use client";

import { useI18n, useLang } from "@/lib/i18n";
import { translateWarning } from "@/lib/quality-zh";
import { translateWarningJa } from "@/lib/quality-ja";
import { AlertTriangle } from "lucide-react";

const zh = { title: "作答质量提示" };
const en = { title: "Response Quality" };
const ja = { title: "回答品質" };

export default function QualityWarning({ warnings, title }: { warnings: string[]; title?: string }) {
  const t = useI18n(zh, en, ja);
  const { lang } = useLang();
  const zhMode = lang === "zh";
  const jaMode = lang === "ja";

  if (!warnings || warnings.length === 0) return null;

  return (
    <div className="mb-6 rounded-xl border border-amber-500/25 bg-amber-500/10 p-4">
      <div className="flex items-center gap-2 mb-2">
        <AlertTriangle className="w-4 h-4 text-amber-400" />
        <h2 className="text-xs font-semibold text-amber-400">{title || t.title}</h2>
      </div>
      <ul className="space-y-1">
        {warnings.map((w, i) => (
          <li key={i} className="text-xs text-amber-400/80 leading-relaxed">
            {jaMode ? translateWarningJa(w) : zhMode ? translateWarning(w) : w}
          </li>
        ))}
      </ul>
    </div>
  );
}
