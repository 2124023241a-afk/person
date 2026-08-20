"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import AppHeader from "@/components/app-header";
import { useI18n } from "@/lib/i18n";
import { BarChart3, CreditCard, Crown, FlaskConical, ShieldCheck, Sparkles, Users } from "lucide-react";

interface AdminUser {
  id: string;
  name: string;
  email: string;
  plan: "free" | "pro";
  isTrial: boolean;
  stripeStatus: string | null;
  creemStatus: string | null;
  trialEndsAt: string | null;
  createdAt: string;
}

const zh = {
  back: "返回",
  title: "运营概览",
  desc: "查看用户、订阅和试用分布，帮助跟踪产品商业化状态。",
  moderation: "故事审核",
  analytics: "增长分析",
  validation: "测评验证",
  loadError: "无法加载运营数据",
  retry: "重试",
  total: "总用户",
  pro: "Pro 用户",
  trial: "试用中",
  stripe: "付费订阅",
  norms: "常模贡献者",
  recent: "最近注册用户",
  name: "用户",
  plan: "方案",
  status: "状态",
  joined: "注册时间",
  free: "免费",
  subscribed: "订阅中",
  trialLabel: "试用",
};

const en: typeof zh = {
  back: "Back",
  title: "Operations Overview",
  desc: "Track users, subscriptions, and trials to keep an eye on commercialization.",
  moderation: "Story Moderation",
  analytics: "Growth Analytics",
  validation: "Validation",
  loadError: "Unable to load operations data",
  retry: "Retry",
  total: "Total users",
  pro: "Pro users",
  trial: "Trials",
  stripe: "Paid subscriptions",
  norms: "Norm contributors",
  recent: "Recently registered",
  name: "User",
  plan: "Plan",
  status: "Status",
  joined: "Joined",
  free: "Free",
  subscribed: "Subscribed",
  trialLabel: "Trial",
};

export default function AdminOverviewPage() {
  const t = useI18n(zh, en);
  const [stats, setStats] = useState<{ total: number; pro: number; trial: number; free: number; stripeActive: number; creemActive: number; normsContributors: number } | null>(null);
  const [recent, setRecent] = useState<AdminUser[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  function load() {
    fetch("/api/admin/overview")
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((data) => {
        setStats(data.stats);
        setRecent(data.recent || []);
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
        setError(true);
      });
  }

  useEffect(() => {
    load();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-navy-950 text-white">
        <AppHeader showUser backTo="/dashboard" backLabel={t.back} />
        <main className="max-w-5xl mx-auto px-6 py-8">
          <div className="animate-pulse space-y-4">
            <div className="h-8 w-48 bg-navy-850/60 rounded-lg" />
            <div className="h-20 bg-navy-850/60 rounded-xl" />
            <div className="h-64 bg-navy-850/60 rounded-xl" />
          </div>
        </main>
      </div>
    );
  }

  if (error || !stats) {
    return (
      <div className="min-h-screen bg-navy-950 text-white">
        <AppHeader showUser backTo="/dashboard" backLabel={t.back} />
        <div className="flex items-center justify-center" style={{ minHeight: "calc(100vh - 56px)" }}>
          <div className="text-center">
            <p className="text-slate-400 mb-4">{t.loadError}</p>
            <button onClick={() => { setLoading(true); setError(false); load(); }} className="mq-primary-btn px-4 py-2">{t.retry}</button>
          </div>
        </div>
      </div>
    );
  }

  const cards = [
    { label: t.total, value: stats.total, icon: <Users className="w-4 h-4" />, accent: "text-indigo-400 bg-indigo-500/15" },
    { label: t.pro, value: stats.pro, icon: <Crown className="w-4 h-4" />, accent: "text-pink-400 bg-pink-500/15" },
    { label: t.trial, value: stats.trial, icon: <Sparkles className="w-4 h-4" />, accent: "text-emerald-400 bg-emerald-500/15" },
    { label: t.stripe, value: stats.stripeActive + stats.creemActive, icon: <CreditCard className="w-4 h-4" />, accent: "text-cyan-400 bg-cyan-500/15" },
    { label: t.norms, value: stats.normsContributors, icon: <ShieldCheck className="w-4 h-4" />, accent: "text-violet-400 bg-violet-500/15" },
  ];

  return (
    <div className="min-h-screen bg-navy-950 text-white">
      <AppHeader showUser backTo="/dashboard" backLabel={t.back} />
      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8 animate-fade-in">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-cyan-500/15 text-cyan-400 flex items-center justify-center"><ShieldCheck className="w-4 h-4" /></div>
            <div>
              <h1 className="text-2xl font-semibold tracking-tight">{t.title}</h1>
              <p className="text-sm text-slate-400">{t.desc}</p>
            </div>
          </div>
          <Link href="/admin/stories" className="mq-ghost-btn px-3 py-1.5">{t.moderation}</Link>
          <Link href="/admin/analytics" className="mq-ghost-btn px-3 py-1.5 flex items-center gap-1.5"><BarChart3 className="w-3.5 h-3.5" />{t.analytics}</Link>
          <Link href="/admin/validation" className="mq-ghost-btn px-3 py-1.5 flex items-center gap-1.5"><FlaskConical className="w-3.5 h-3.5" />{t.validation}</Link>
        </div>

          <div className="grid grid-cols-2 lg:grid-cols-5 gap-3 mb-8">
          {cards.map((card) => (
            <div key={card.label} className="mq-surface rounded-xl p-4">
              <div className={"w-8 h-8 rounded-lg flex items-center justify-center mb-3 " + card.accent}>{card.icon}</div>
              <p className="text-[10px] text-slate-500 mb-1">{card.label}</p>
              <p className="text-2xl font-semibold mq-numeral">{card.value}</p>
            </div>
          ))}
        </div>

        <section className="mq-surface rounded-xl overflow-hidden">
          <div className="px-5 py-4 border-b border-white/10">
            <h2 className="text-sm font-semibold">{t.recent}</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-white/10 text-slate-500">
                  <th className="px-5 py-3 font-medium">{t.name}</th>
                  <th className="px-5 py-3 font-medium">{t.plan}</th>
                  <th className="px-5 py-3 font-medium">{t.status}</th>
                  <th className="px-5 py-3 font-medium">{t.joined}</th>
                </tr>
              </thead>
              <tbody>
                {recent.map((user) => (
                  <tr key={user.id} className="border-b border-white/5 last:border-0">
                    <td className="px-5 py-3">
                      <p className="text-slate-200 font-medium">{user.name}</p>
                      <p className="text-[10px] text-slate-500">{user.email}</p>
                    </td>
                    <td className="px-5 py-3">
                      <span className={"text-[10px] px-2 py-0.5 rounded-full border " + (user.plan === "pro" ? "text-pink-400 border-pink-500/25 bg-pink-500/10" : "text-slate-400 border-slate-600 bg-slate-500/10")}>
                        {user.plan === "pro" ? "Pro" : t.free}
                      </span>
                    </td>
                    <td className="px-5 py-3">
                      {user.isTrial ? (
                        <span className="text-[10px] text-emerald-400">{t.trialLabel}</span>
                      ) : user.stripeStatus || user.creemStatus ? (
                        <span className="text-[10px] text-cyan-400">{user.stripeStatus || user.creemStatus}</span>
                      ) : (
                        <span className="text-[10px] text-slate-600">—</span>
                      )}
                    </td>
                    <td className="px-5 py-3 text-slate-500">{new Date(user.createdAt).toLocaleDateString()}</td>
                  </tr>
                ))}
                {recent.length === 0 && (
                  <tr><td colSpan={4} className="px-5 py-8 text-center text-slate-500">—</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  );
}
