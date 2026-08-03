import Link from "next/link";
import { useI18n } from "@/lib/i18n";

const zh = {
  brand: "MindQuest · 科学心理测评",
  sample: "示例报告",
  pricing: "会员方案",
  toggleTo: "查看「结果预览版」→",
  toggleFrom: "查看「权威版」→",
};

const en: typeof zh = {
  brand: "MindQuest · Scientific assessments",
  sample: "Sample report",
  pricing: "Membership",
  toggleTo: "View the result-preview version →",
  toggleFrom: "View the authority version →",
};

export default function LandingFooter({ variant }: { variant: "authority" | "preview" }) {
  const t = useI18n(zh, en);
  return (
    <footer className="border-t border-navy-800/60">
      <div className="max-w-6xl mx-auto px-6 py-10 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-md bg-indigo-500 flex items-center justify-center text-[9px] font-bold text-white">MQ</div>
          <span className="text-xs text-slate-500">{t.brand}</span>
        </div>
        <div className="flex items-center gap-5 text-xs text-slate-500">
          <Link href="/report/preview" className="hover:text-slate-300 transition-colors">{t.sample}</Link>
          <Link href="/pricing" className="hover:text-slate-300 transition-colors">{t.pricing}</Link>
          {variant === "authority" ? (
            <Link href="/?variant=preview" className="hover:text-slate-300 transition-colors">{t.toggleTo}</Link>
          ) : (
            <Link href="/" className="hover:text-slate-300 transition-colors">{t.toggleFrom}</Link>
          )}
        </div>
      </div>
    </footer>
  );
}
