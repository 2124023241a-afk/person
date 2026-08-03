"use client";

import { useState } from "react";
import Link from "next/link";
import AppHeader from "@/components/app-header";
import { useAuth } from "@/components/providers";
import { useI18n } from "@/lib/i18n";
import { ArrowRight, Check, Crown, Lock, Sparkles } from "lucide-react";

const zh = {
  title: "选择适合你的方案",
  sub: "所有测评都可免费完成，Pro 解锁更完整的综合分析、行动建议与长期追踪。",
  freeName: "免费版",
  freePrice: "¥0",
  freePeriod: "永久",
  proName: "Pro",
  proPrice: "¥29",
  proPeriod: "/月",
  proBadge: "推荐",
  freeFeatures: [
    "6 项科学测评（人格 / 智能 / 价值观 / 情商 / 能力档案 / 认知）",
    "单项可视化报告与历史趋势",
    "作答质量校验",
    "中英日三语",
  ],
  proFeatures: [
    "免费版全部功能",
    "综合报告完整行动建议与资源",
    "30 天成长计划",
    "单项报告深度推荐与解读",
    "无限次重测",
    "优先体验新测评",
  ],
  startFree: "免费开始",
  upgrade: "升级 Pro",
  alreadyPro: "你已是 Pro",
  activationLabel: "输入激活码",
  activate: "激活",
  activationPlaceholder: "请输入激活码",
  invalidCode: "激活码无效或未配置。",
  activated: "已成功升级为 Pro！",
  lockedNote: "激活码由产品方提供；本地开发可运行 npm run db:plan <email> pro。",
  checkoutFallback: "当前未配置支付链接，请使用激活码升级。",
};

const en: typeof zh = {
  title: "Choose Your Plan",
  sub: "Every assessment is free to complete. Pro unlocks deeper integrated analysis, actionable advice, and long-term tracking.",
  freeName: "Free",
  freePrice: "$0",
  freePeriod: "forever",
  proName: "Pro",
  proPrice: "$4.99",
  proPeriod: "/mo",
  proBadge: "Recommended",
  freeFeatures: [
    "6 scientific assessments (personality / intelligence / values / EQ / capability / cognition)",
    "Individual reports and history trends",
    "Response quality checks",
    "Trilingual UI (中文 / English / 日本語)",
  ],
  proFeatures: [
    "Everything in Free",
    "Full integrated advice and resources",
    "30-day growth plan",
    "Deep recommendations on every report",
    "Unlimited retakes",
    "Early access to new assessments",
  ],
  startFree: "Start Free",
  upgrade: "Upgrade to Pro",
  alreadyPro: "You are Pro",
  activationLabel: "Enter activation code",
  activate: "Activate",
  activationPlaceholder: "Enter your activation code",
  invalidCode: "Invalid or unconfigured activation code.",
  activated: "Pro activated successfully!",
  lockedNote: "Codes are provided by the product owner; for local development run npm run db:plan <email> pro.",
  checkoutFallback: "No payment link is configured yet. Use an activation code instead.",
};

export default function PricingPage() {
  const t = useI18n(zh, en);
  const zhMode = t === zh;
  const { user, loading } = useAuth();
  const [code, setCode] = useState("");
  const [message, setMessage] = useState("");
  const [activating, setActivating] = useState(false);

  async function checkout() {
    setMessage("");
    const res = await fetch("/api/payment/checkout", { method: "POST" });
    if (res.ok) {
      const data = await res.json();
      if (data.url) {
        window.location.href = data.url;
      } else {
        setMessage(t.checkoutFallback);
      }
    }
  }

  async function activate() {
    if (!code.trim()) return;
    setActivating(true);
    setMessage("");
    const res = await fetch("/api/user/plan", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ activationCode: code.trim() }),
    });
    if (res.ok) {
      setMessage(t.activated);
      window.location.reload();
    } else {
      setMessage(t.invalidCode);
    }
    setActivating(false);
  }

  const featureRow = (f: string, included: boolean) => (
    <li key={f} className={"flex items-start gap-2 text-xs leading-relaxed " + (included ? "text-slate-300" : "text-slate-600")}>
      <span className={"w-4 h-4 rounded-full flex items-center justify-center shrink-0 mt-0.5 " + (included ? "bg-emerald-500/15 text-emerald-400" : "bg-navy-800 text-slate-600")}>
        <Check className="w-3 h-3" />
      </span>
      {f}
    </li>
  );

  return (
    <div className="min-h-screen bg-navy-950 text-white">
      <AppHeader showUser userName={user?.name} />
      <main className="max-w-4xl mx-auto px-6 py-16 animate-fade-in">
        <div className="text-center mb-12">
          <h1 className="text-3xl font-bold mb-3">{t.title}</h1>
          <p className="text-sm text-slate-400 max-w-xl mx-auto">{t.sub}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          <div className="p-6 rounded-xl bg-navy-900/60 border border-navy-800/50">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-sm font-semibold">{t.freeName}</h2>
            </div>
            <div className="flex items-end gap-1 mb-6">
              <span className="text-3xl font-bold">{t.freePrice}</span>
              <span className="text-xs text-slate-500 mb-1.5">/ {t.freePeriod}</span>
            </div>
            <ul className="space-y-2.5 mb-8">
              {t.freeFeatures.map((f) => featureRow(f, true))}
            </ul>
            <Link href="/register" className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg border border-slate-600 text-slate-200 text-sm font-semibold hover:bg-slate-700 transition-colors">
              {t.startFree}<ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="p-6 rounded-xl bg-navy-900/80 border border-pink-500/30 relative">
            <span className="absolute top-4 right-4 text-[10px] px-2 py-0.5 rounded-full bg-pink-500/15 text-pink-400 border border-pink-500/25 font-medium">{t.proBadge}</span>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-pink-500/15 text-pink-400 flex items-center justify-center"><Crown className="w-4 h-4" /></div>
              <h2 className="text-sm font-semibold">{t.proName}</h2>
            </div>
            <div className="flex items-end gap-1 mb-6">
              <span className="text-3xl font-bold text-pink-400">{t.proPrice}</span>
              <span className="text-xs text-slate-500 mb-1.5">{t.proPeriod}</span>
            </div>
            <ul className="space-y-2.5 mb-8">
              {t.proFeatures.map((f) => featureRow(f, true))}
            </ul>
            {loading ? (
              <div className="w-full px-5 py-2.5 rounded-lg bg-pink-500 text-white text-sm font-semibold text-center animate-pulse">...</div>
            ) : user?.plan === "pro" ? (
              <div className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-sm font-semibold">
                <Sparkles className="w-4 h-4" />{t.alreadyPro}
              </div>
            ) : user ? (
              <div className="space-y-3">
                <button onClick={checkout} className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-pink-500 text-white text-sm font-semibold hover:bg-pink-400 transition-colors">
                  {t.upgrade}<ArrowRight className="w-4 h-4" />
                </button>
                <div className="text-center text-[10px] text-slate-600">- {zhMode ? "或" : "or"} -</div>
                <label className="block text-xs text-slate-400">{t.activationLabel}</label>
                <div className="flex gap-2">
                  <input
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                    placeholder={t.activationPlaceholder}
                    className="flex-1 px-3 py-2.5 rounded-lg bg-navy-950 border border-slate-600 text-white placeholder:text-slate-500 text-sm focus:outline-none focus:border-pink-500 transition-colors"
                  />
                  <button onClick={activate} disabled={activating} className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-pink-500 text-white text-sm font-semibold hover:bg-pink-400 disabled:opacity-50 transition-colors">
                    <Lock className="w-3.5 h-3.5" />{activating ? "..." : t.activate}
                  </button>
                </div>
                {message && <p className="text-xs text-amber-400">{message}</p>}
                <p className="text-[10px] text-slate-600">{t.lockedNote}</p>
              </div>
            ) : (
              <Link href="/register" className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-pink-500 text-white text-sm font-semibold hover:bg-pink-400 transition-colors">
                {t.upgrade}<ArrowRight className="w-4 h-4" />
              </Link>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
