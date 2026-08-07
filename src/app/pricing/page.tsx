"use client";

import { useState } from "react";
import Link from "next/link";
import AppHeader from "@/components/app-header";
import { useAuth } from "@/components/providers";
import { useI18n } from "@/lib/i18n";
import { ArrowRight, Check, Crown, Lock, Sparkles, Target } from "lucide-react";

const zh = {
  title: "选择适合你的方案",
  sub: "所有测评都可免费完成；Pro 解锁持续追踪、一键行动与更具体的职业差距分析。",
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
    "重测趋势与精力指数追踪",
    "报告建议一键加入成长目标",
    "成长教练问答",
    "岗位差距分析与双岗位对比",
    "认知档案深度分析（趋势 / 常模 / 置信区间）",
    "企业证据链与作品集核验",
    "目标旅程与职业匹配度追踪",
  ],
  startFree: "免费开始",
  upgrade: "升级 Pro",
  trialCta: "免费试用 7 天",
  trialNote: "7 天全功能试用，到期自动回到免费版。",
  trialLeft: "试用剩余 {n} 天",
  trialEndDate: "到期日：{d}",
  manageSubscription: "管理订阅",
  subscribedBadge: "订阅中",
  trialStarted: "试用已开始，享受完整 Pro 功能！",
  alreadyPro: "你已是 Pro",
  activationLabel: "输入激活码",
  activate: "激活",
  activationPlaceholder: "请输入激活码",
  invalidCode: "激活码无效或未配置。",
  activated: "已成功升级为 Pro！",
  lockedNote: "激活码由产品方提供；本地开发可运行 npm run db:plan <email> pro。",
  checkoutFallback: "当前未配置支付链接，请使用激活码升级。",
  valueTitle: "为什么值得升级",
  valueSub: "免费版适合体验与单次报告；Pro 把报告变成每天可执行、可追踪的成长过程。",
  valueTracking: "持续追踪",
  valueTrackingDesc: "重测自动对比上次结果，精力趋势随时间展开。",
  valueAction: "一键行动",
  valueActionDesc: "报告里的建议可以直接加入目标，成长页教练回答你的问题。",
  valueCareer: "职业差距",
  valueCareerDesc: "看最佳岗位还差什么，对比两个方向再决定投入。",
  privacy: "隐私政策",
  terms: "服务条款",
  data: "数据处理",
  loggedInAs: "已登录为 {email}",
  logout: "退出登录",
};

const en: typeof zh = {
  title: "Choose Your Plan",
  sub: "Every assessment is free to complete. Pro unlocks continuous tracking, one-click actions, and more concrete career gap analysis.",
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
    "Retake trends and Energy Index tracking",
    "One-click add report actions to goals",
    "Growth Coach Q&A",
    "Role gap analysis and two-role comparison",
    "Deep cognitive profile with trends, percentiles, and confidence ranges",
    "Enterprise evidence chain and portfolio verification",
    "Goal journey and career fit tracking",
  ],
  startFree: "Start Free",
  upgrade: "Upgrade to Pro",
  trialCta: "Try Pro Free for 7 Days",
  trialNote: "Full Pro access for 7 days, then automatically returns to Free.",
  trialLeft: "{n} days left in trial",
  trialEndDate: "Ends {d}",
  manageSubscription: "Manage Subscription",
  subscribedBadge: "Subscribed",
  trialStarted: "Trial started - enjoy full Pro access!",
  alreadyPro: "You are Pro",
  activationLabel: "Enter activation code",
  activate: "Activate",
  activationPlaceholder: "Enter your activation code",
  invalidCode: "Invalid or unconfigured activation code.",
  activated: "Pro activated successfully!",
  lockedNote: "Codes are provided by the product owner; for local development run npm run db:plan <email> pro.",
  checkoutFallback: "No payment link is configured yet. Use an activation code instead.",
  valueTitle: "Why Upgrade",
  valueSub: "Free is great for trying assessments and single reports. Pro turns reports into a daily, trackable growth process.",
  valueTracking: "Continuous Tracking",
  valueTrackingDesc: "Retakes compare against previous results, and energy trends unfold over time.",
  valueAction: "One-Click Action",
  valueActionDesc: "Report advice can be added straight to goals, and the coach answers your questions.",
  valueCareer: "Career Gap",
  valueCareerDesc: "See what your best-fit role still needs and compare two directions before investing.",
  privacy: "Privacy",
  terms: "Terms",
  data: "Data",
  loggedInAs: "Signed in as {email}",
  logout: "Sign out",
};

const ja: typeof zh = {
  title: "プランを選ぶ",
  sub: "すべての評価は無料で受けられます。Proは継続的な追跡、ワンクリックのアクション、より具体的なキャリアギャップ分析を提供します。",
  freeName: "無料版",
  freePrice: "¥0",
  freePeriod: "無期限",
  proName: "Pro",
  proPrice: "¥29",
  proPeriod: "/月",
  proBadge: "おすすめ",
  freeFeatures: [
    "6つの科学的評価（性格 / 知能 / 価値観 / EQ / 能力プロフィール / 認知）",
    "個別の可視化レポートと履歴トレンド",
    "回答品質チェック",
    "3言語対応（中文 / English / 日本語）",
  ],
  proFeatures: [
    "無料版の全機能",
    "総合レポートの完全な行動アドバイスとリソース",
    "30日間の成長プラン",
    "各レポートの詳細なおすすめと解釈",
    "再受験回数無制限",
    "再受験トレンドとエネルギー指数の追跡",
    "レポートのアドバイスを目標にワンクリック追加",
    "成長コーチQ&A",
    "職務ギャップ分析と2職種の比較",
    "認知プロフィールの詳細分析（推移 / 常模 / 信頼区間）",
    "エンタープライズ証拠チェーンとポートフォリオ検証",
    "目標ジャーニーとキャリア適合度の追跡",
  ],
  startFree: "無料で始める",
  upgrade: "Proにアップグレード",
  trialCta: "7日間無料トライアル",
  trialNote: "7日間すべてのPro機能を利用でき、期間終了後は自動的に無料版に戻ります。",
  trialLeft: "トライアル残り{n}日",
  trialEndDate: "終了日：{d}",
  manageSubscription: "サブスクリプション管理",
  subscribedBadge: "サブスク中",
  trialStarted: "トライアルを開始しました。Proの全機能をお楽しみください！",
  alreadyPro: "あなたはProです",
  activationLabel: "アクティベーションコードを入力",
  activate: "アクティベート",
  activationPlaceholder: "アクティベーションコードを入力",
  invalidCode: "アクティベーションコードが無効または未設定です。",
  activated: "Proへのアップグレードに成功しました！",
  lockedNote: "コードは製品提供元から配布されます。ローカル開発では npm run db:plan <email> pro を実行できます。",
  checkoutFallback: "支払いリンクがまだ設定されていません。アクティベーションコードを使用してください。",
  valueTitle: "アップグレードする理由",
  valueSub: "無料版は評価の体験と単発レポートに最適です。Proはレポートを毎日実行・追跡できる成長プロセスに変えます。",
  valueTracking: "継続的な追跡",
  valueTrackingDesc: "再受験は前回の結果と自動比較され、エネルギー傾向が時間とともに展開します。",
  valueAction: "ワンクリックアクション",
  valueActionDesc: "レポートのアドバイスを目標に直接追加でき、コーチが質問に答えます。",
  valueCareer: "キャリアギャップ",
  valueCareerDesc: "最適な職務に何が足りないかを見て、投資前に2つの方向を比較します。",
  privacy: "プライバシーポリシー",
  terms: "利用規約",
  data: "データの取り扱い",
  loggedInAs: "{email} でログイン中",
  logout: "ログアウト",
};

export default function PricingPage() {
  const t = useI18n(zh, en, ja);
  const zhMode = t === zh;
  const { user, loading } = useAuth();
  const [code, setCode] = useState("");
  const [message, setMessage] = useState("");
  const [trialMsg, setTrialMsg] = useState("");
  const [trialEndsAt, setTrialEndsAt] = useState<string | null>(null);
  const [activating, setActivating] = useState(false);
  const [now] = useState(() => Date.now());

  async function startTrial() {
    setTrialMsg("");
    const res = await fetch("/api/user/trial", { method: "POST" });
    if (res.ok) {
      const data = await res.json();
      const endsAt = data.endsAt || data.alreadyActive?.endsAt || null;
      setTrialEndsAt(endsAt);
      const days = endsAt ? Math.max(0, Math.ceil((new Date(endsAt).getTime() - Date.now()) / 86400000)) : 0;
      setTrialMsg(`${t.trialStarted} ${t.trialLeft.replace("{n}", String(days))}`);
      window.location.reload();
    } else {
      setTrialMsg(t.invalidCode);
    }
  }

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

  async function openPortal() {
    const res = await fetch("/api/payment/portal", { method: "POST" });
    if (res.ok) {
      const data = await res.json();
      if (data.url) window.location.href = data.url;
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

  async function logout() {
    await fetch("/api/logout", { method: "POST" });
    window.location.href = "/";
  }

  const featureRow = (f: string, included: boolean) => (
    <li key={f} className={"flex items-start gap-2 text-xs leading-relaxed " + (included ? "text-slate-300" : "text-slate-600")}>
      <span className={"w-4 h-4 rounded-full flex items-center justify-center shrink-0 mt-0.5 " + (included ? "bg-emerald-500/15 text-emerald-400" : "bg-navy-800 text-slate-600")}>
        <Check className="w-3 h-3" />
      </span>
      {f}
    </li>
  );

  const activeTrialEndsAt = trialEndsAt || user?.trialEndsAt || null;
  const trialDaysLeft = activeTrialEndsAt && now ? Math.max(0, Math.ceil((new Date(activeTrialEndsAt).getTime() - now) / 86400000)) : 0;

  return (
    <div className="min-h-screen bg-navy-950 text-white">
      <AppHeader />
      <main className="relative max-w-4xl mx-auto px-6 py-16 animate-fade-in">
        <div className="text-center mb-12">
          <h1 className="text-3xl font-bold mb-3">{t.title}</h1>
          <p className="text-sm text-slate-400 max-w-xl mx-auto">{t.sub}</p>
        </div>

        {user && !loading && (
          <div className="text-center mb-6">
            <p className="text-xs text-slate-500">
              {t.loggedInAs.replace("{email}", user.email)} ·{" "}
              <button onClick={logout} className="text-indigo-400 hover:text-indigo-300 transition-colors">
                {t.logout}
              </button>
            </p>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          <div className="mq-surface rounded-2xl p-6 mq-surface-hover">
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
            <Link href="/register" className="mq-ghost-btn w-full py-2.5">
              {t.startFree}<ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="mq-surface rounded-2xl p-6 border-pink-500/30 relative mq-surface-hover">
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
              <div className="mq-pink-btn w-full py-2.5 text-center animate-pulse">...</div>
            ) : user?.plan === "pro" ? (
              <div className="space-y-3">
                <div className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-sm font-semibold">
                  <Sparkles className="w-4 h-4" />{user?.stripeStatus && ["active", "trialing", "past_due"].includes(user.stripeStatus) ? t.subscribedBadge : t.alreadyPro}
                </div>
                {user?.stripeStatus && ["active", "trialing", "past_due"].includes(user.stripeStatus) && (
                  <button onClick={openPortal} className="mq-ghost-btn w-full py-2.5">{t.manageSubscription}</button>
                )}
              </div>
            ) : user ? (
              <div className="space-y-3">
                <button onClick={startTrial} className="mq-green-btn w-full py-2.5">
                  {t.trialCta}
                </button>
                <p className="text-[10px] text-slate-600 text-center">{t.trialNote}</p>
                {user?.isTrial && activeTrialEndsAt && (
                  <p className="text-[10px] text-emerald-400 text-center">{t.trialLeft.replace("{n}", String(trialDaysLeft))} · {t.trialEndDate.replace("{d}", new Date(activeTrialEndsAt).toLocaleDateString())}</p>
                )}
                {trialMsg && <p className="text-xs text-emerald-400">{trialMsg}</p>}
                <button onClick={checkout} className="mq-pink-btn w-full py-2.5">
                  {t.upgrade}<ArrowRight className="w-4 h-4" />
                </button>
                <div className="text-center text-[10px] text-slate-600">- {zhMode ? "或" : "or"} -</div>
                <label className="block text-xs text-slate-400">{t.activationLabel}</label>
                <div className="flex gap-2">
                  <input
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                    placeholder={t.activationPlaceholder}
                    className="mq-input flex-1"
                  />
                  <button onClick={activate} disabled={activating} className="mq-pink-btn px-4 py-2.5 disabled:opacity-50">
                    <Lock className="w-3.5 h-3.5" />{activating ? "..." : t.activate}
                  </button>
                </div>
                {message && <p className="text-xs text-amber-400">{message}</p>}
                <p className="text-[10px] text-slate-600">{t.lockedNote}</p>
              </div>
            ) : (
              <Link href="/register" className="mq-pink-btn w-full py-2.5">
                {t.upgrade}<ArrowRight className="w-4 h-4" />
              </Link>
            )}
          </div>
        </div>

        <section className="mb-10">
          <h2 className="text-center text-sm font-semibold mb-2">{t.valueTitle}</h2>
          <p className="text-center text-xs text-slate-500 mb-6">{t.valueSub}</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mq-stagger">
            {[
              { icon: <Sparkles className="w-4 h-4" />, title: t.valueTracking, desc: t.valueTrackingDesc, accent: "text-indigo-400 bg-indigo-500/15" },
              { icon: <Check className="w-4 h-4" />, title: t.valueAction, desc: t.valueActionDesc, accent: "text-emerald-400 bg-emerald-500/15" },
              { icon: <Target className="w-4 h-4" />, title: t.valueCareer, desc: t.valueCareerDesc, accent: "text-amber-400 bg-amber-500/15" },
            ].map((c) => (
              <div key={c.title} className="mq-surface rounded-xl p-5 mq-surface-hover">
                <div className={"mq-icon-tile w-8 h-8 mb-3 " + c.accent}>{c.icon}</div>
                <h3 className="text-sm font-semibold mb-1">{c.title}</h3>
                <p className="text-xs text-slate-500 leading-relaxed">{c.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <div className="flex justify-center gap-5 text-xs text-slate-500">
          <Link href="/privacy" className="hover:text-slate-300 transition-colors">{t.privacy}</Link>
          <Link href="/terms" className="hover:text-slate-300 transition-colors">{t.terms}</Link>
          <Link href="/data" className="hover:text-slate-300 transition-colors">{t.data}</Link>
        </div>
      </main>
    </div>
  );
}
