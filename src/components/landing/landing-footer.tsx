import Link from "next/link";
import { useI18n } from "@/lib/i18n";

const zh = {
  brand: "MindQuest · 基于研究的心理测评",
  sample: "示例报告",
  pricing: "会员方案",
  methodology: "方法论与验证",
  evidence: "平台证据",
  privacy: "隐私政策",
  terms: "服务条款",
  data: "数据处理",
  toggleTo: "查看「结果预览版」→",
  toggleFrom: "查看「权威版」→",
};

const en: typeof zh = {
  brand: "MindQuest · Research-based assessments",
  sample: "Sample report",
  pricing: "Membership",
  methodology: "Methodology & Validation",
  evidence: "Platform Evidence",
  privacy: "Privacy",
  terms: "Terms",
  data: "Data",
  toggleTo: "View the result-preview version →",
  toggleFrom: "View the authority version →",
};

const ja: typeof zh = {
  brand: "MindQuest · 研究に基づく心理評価",
  sample: "サンプルレポート",
  pricing: "メンバーシップ",
  methodology: "方法論と検証",
  evidence: "プラットフォームのエビデンス",
  privacy: "プライバシーポリシー",
  terms: "利用規約",
  data: "データの取り扱い",
  toggleTo: "結果プレビュー版を見る →",
  toggleFrom: "権威版を見る →",
};

export default function LandingFooter({ variant }: { variant: "authority" | "preview" }) {
  const t = useI18n(zh, en, ja);
  return (
    <footer className="border-t border-navy-800/60">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 flex flex-col sm:flex-row items-center justify-between gap-5">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-lg bg-indigo-500 flex items-center justify-center text-[10px] font-bold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]">MQ</div>
          <span className="text-sm font-medium text-slate-300">{t.brand}</span>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2.5 text-xs text-slate-400">
          <Link href="/methodology" className="hover:text-slate-200 transition-colors">{t.methodology}</Link>
          <Link href="/evidence" className="hover:text-slate-200 transition-colors">{t.evidence}</Link>
          <Link href="/report/preview" className="hover:text-slate-200 transition-colors">{t.sample}</Link>
          <Link href="/pricing" className="hover:text-slate-200 transition-colors">{t.pricing}</Link>
          <Link href="/privacy" className="hover:text-slate-200 transition-colors">{t.privacy}</Link>
          <Link href="/terms" className="hover:text-slate-200 transition-colors">{t.terms}</Link>
          <Link href="/data" className="hover:text-slate-200 transition-colors">{t.data}</Link>
          {variant === "authority" ? (
            <Link href="/?variant=preview" className="hover:text-slate-200 transition-colors">{t.toggleTo}</Link>
          ) : (
            <Link href="/" className="hover:text-slate-200 transition-colors">{t.toggleFrom}</Link>
          )}
        </div>
      </div>
    </footer>
  );
}
