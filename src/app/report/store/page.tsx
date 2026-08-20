"use client";

import { useState } from "react";
import Link from "next/link";
import AppHeader from "@/components/app-header";
import { useAuth } from "@/components/providers";
import { useI18n } from "@/lib/i18n";
import { ArrowRight, Check, Crown, FileText, Lock, Sparkles } from "lucide-react";

const zh = {
  back: "返回",
  title: "报告商店",
  sub: "单次购买综合报告，或订阅 Pro 解锁全部报告与教练跟进。",
  reportName: "综合成长报告",
  reportDesc: "六项测评、角色匹配、90 天计划、AI 教练记忆与企业证据链。",
  price: "$29",
  priceNote: "单次购买，永久保留",
  buy: "购买此报告",
  buying: "正在创建支付...",
  includedTitle: "报告包含",
  included: [
    "六项测评综合画像",
    "90 天个人发展计划",
    "AI 教练记忆与周报",
    "角色差距与双角色对比",
    "企业证据链与分享链接",
  ],
  alreadyUnlocked: "你已拥有此报告",
  viewReport: "查看报告",
  subscribe: "订阅 Pro",
  fallback: "支付尚未配置。本地开发可运行 npm run unlock-report <email> integrated。",
  needLogin: "登录后即可购买",
  login: "登录",
};

const en: typeof zh = {
  back: "Back",
  title: "Report Store",
  sub: "Buy the integrated report once, or subscribe to Pro for every report and ongoing coach follow-up.",
  reportName: "Integrated Growth Report",
  reportDesc: "Six assessments, role fit, a 90-day plan, AI Coach memory, and an enterprise evidence chain.",
  price: "$29",
  priceNote: "One-time purchase, yours to keep",
  buy: "Buy this report",
  buying: "Creating checkout...",
  includedTitle: "What's inside",
  included: [
    "Integrated profile across six assessments",
    "90-day personal development plan",
    "AI Coach memory and weekly reports",
    "Role gap analysis and two-role comparison",
    "Enterprise evidence chain and share link",
  ],
  alreadyUnlocked: "You already own this report",
  viewReport: "View report",
  subscribe: "Subscribe to Pro",
  fallback: "Payment is not configured yet. For local development run npm run unlock-report <email> integrated.",
  needLogin: "Sign in to buy this report",
  login: "Sign in",
};

const ja: typeof zh = {
  back: "戻る",
  title: "レポートストア",
  sub: "統合レポートを一度購入するか、Proに登録して全レポートとコーチの継続サポートを利用できます。",
  reportName: "統合成長レポート",
  reportDesc: "6つのテスト、ロール適合、90日プラン、AIコーチの記憶、企業向け証拠チェーン。",
  price: "$29",
  priceNote: "一度購入、ずっと利用可能",
  buy: "このレポートを購入",
  buying: "チェックアウトを作成中...",
  includedTitle: "含まれる内容",
  included: [
    "6つのテストを統合したプロフィール",
    "90日間のパーソナル成長プラン",
    "AIコーチの記憶と週次レポート",
    "ロールギャップ分析と2ロール比較",
    "企業向け証拠チェーンと共有リンク",
  ],
  alreadyUnlocked: "このレポートを所有しています",
  viewReport: "レポートを見る",
  subscribe: "Proに登録",
  fallback: "支払いはまだ設定されていません。ローカル開発では npm run unlock-report <email> integrated を実行してください。",
  needLogin: "購入するにはログインしてください",
  login: "ログイン",
};

export default function ReportStorePage() {
  const t = useI18n(zh, en, ja);
  const { user, loading } = useAuth();
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  async function buy() {
    if (!user) return;
    setBusy(true);
    setMessage("");
    try {
      const res = await fetch("/api/report/unlock/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ reportKey: "integrated" }),
      });
      if (res.ok) {
        const data = await res.json();
        if (data.unlocked) {
          window.location.href = "/report/integrated";
        } else if (data.url) {
          window.location.href = data.url;
        } else {
          setMessage(t.fallback);
        }
      } else {
        setMessage(t.fallback);
      }
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="min-h-screen bg-navy-950 text-white">
      <AppHeader backTo="/report/preview" backLabel={t.back} />
      <main className="max-w-3xl mx-auto px-4 sm:px-6 py-10 animate-fade-in">
        <div className="mb-8">
          <span className="mq-chip mb-3"><FileText className="w-3.5 h-3.5" />{t.title}</span>
          <h1 className="text-2xl font-semibold mb-2">{t.reportName}</h1>
          <p className="text-sm text-slate-400 leading-relaxed">{t.sub}</p>
        </div>

        <section className="mq-surface mq-surface-rich rounded-2xl p-6 md:p-8 mb-8">
          <div className="flex flex-wrap items-start justify-between gap-5">
            <div className="min-w-0">
              <p className="text-sm font-semibold mb-1">{t.reportDesc}</p>
              <ul className="mt-4 space-y-2">
                {t.included.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-xs text-slate-300 leading-relaxed">
                    <Check className="w-3.5 h-3.5 text-emerald-400 mt-0.5 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="text-right shrink-0">
              <p className="text-3xl font-bold text-indigo-300">{t.price}</p>
              <p className="text-[10px] text-slate-500 mt-1">{t.priceNote}</p>
            </div>
          </div>
          <div className="mt-6">
            {loading ? (
              <div className="mq-primary-btn w-full py-3 text-center animate-pulse">...</div>
            ) : !user ? (
              <Link href="/login" className="mq-primary-btn w-full py-3">{t.needLogin}<ArrowRight className="w-4 h-4" /></Link>
            ) : (
              <button onClick={buy} disabled={busy} data-track-event="report_store_buy" className="mq-primary-btn w-full py-3 disabled:opacity-50">
                {busy ? t.buying : t.buy}<ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
          {message && <p className="text-xs text-amber-400 mt-3">{message}</p>}
        </section>

        <div className="flex flex-wrap gap-3">
          <Link href="/pricing" className="mq-ghost-btn px-4 py-2 text-xs">{t.subscribe}<Crown className="w-3.5 h-3.5" /></Link>
          <Link href="/report/integrated" className="mq-ghost-btn px-4 py-2 text-xs">{t.viewReport}<Sparkles className="w-3.5 h-3.5" /></Link>
        </div>
        <p className="text-[10px] text-slate-600 mt-4 flex items-center gap-1.5"><Lock className="w-3 h-3" />{t.priceNote}</p>
      </main>
    </div>
  );
}
