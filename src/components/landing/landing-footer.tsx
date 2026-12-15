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
    <footer className="border-t border-[var(--mq-border)] bg-[var(--mq-bg-elevated)]">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-5 px-4 py-10 sm:flex-row sm:items-center sm:px-6">
        <div className="flex items-center gap-2.5">
          <div className="flex h-7 w-7 items-center justify-center rounded-md bg-[var(--mq-primary)] text-xs font-bold text-white">MQ</div>
          <span className="text-sm font-medium text-[var(--mq-text)]">{t.brand}</span>
        </div>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2.5 text-xs text-[var(--mq-muted)]">
          <Link href="/methodology" className="hover:text-[var(--mq-text)]">{t.methodology}</Link>
          <Link href="/evidence" className="hover:text-[var(--mq-text)]">{t.evidence}</Link>
          <Link href="/report/preview" className="hover:text-[var(--mq-text)]">{t.sample}</Link>
          <Link href="/pricing" className="hover:text-[var(--mq-text)]">{t.pricing}</Link>
          <Link href="/privacy" className="hover:text-[var(--mq-text)]">{t.privacy}</Link>
          <Link href="/terms" className="hover:text-[var(--mq-text)]">{t.terms}</Link>
          <Link href="/data" className="hover:text-[var(--mq-text)]">{t.data}</Link>
          {variant === "authority" ? (
            <Link href="/?variant=preview" className="hover:text-[var(--mq-text)]">{t.toggleTo}</Link>
          ) : (
            <Link href="/" className="hover:text-[var(--mq-text)]">{t.toggleFrom}</Link>
          )}
        </div>
      </div>
    </footer>
  );
}
