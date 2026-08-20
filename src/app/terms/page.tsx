"use client";

import Link from "next/link";
import AppHeader from "@/components/app-header";
import { useI18n } from "@/lib/i18n";

const zh = {
  title: "用户协议",
  back: "返回",
  account: "账号与数据",
  accountDesc: "你拥有自己的数据。删除账号会同时删除本地存储的测评、成长与复盘记录。",
  use: "允许的使用方式",
  useDesc: "本工具用于个人发展与自我反思。不得用于临床诊断、雇佣筛选或对他人的不当评价。",
  liability: "免责声明",
  liabilityDesc: "测评结果基于自报数据与公开参考标准，仅作方向性参考，不构成专业建议。",
  changes: "变更",
  changesDesc: "功能与条款可能随产品迭代更新，重要变更会在应用内说明。",
  payments: "支付与订阅",
  paymentsDesc: "Pro 订阅与报告解锁由 Creem 或 Stripe 处理；订阅按周期续费，可随时取消。",
  dataRequests: "数据保护请求",
  dataRequestsDesc: "GDPR/CCPA 请求可通过隐私政策页面提交，我们会在核实身份后于法定期限内处理。",
};

const en: typeof zh = {
  title: "Terms of Service",
  back: "Back",
  account: "Account and data",
  accountDesc: "You own your data. Deleting your account removes locally stored assessments, growth, and review records.",
  use: "Permitted use",
  useDesc: "This tool is for personal development and reflection. It must not be used for clinical diagnosis, employment screening, or unfair evaluation of others.",
  liability: "Disclaimer",
  liabilityDesc: "Results are based on self-report and public reference standards. They are directional and not professional advice.",
  changes: "Changes",
  changesDesc: "Features and terms may evolve; important changes will be explained in the app.",
  payments: "Payments and subscriptions",
  paymentsDesc: "Pro subscriptions and report unlocks are processed by Creem or Stripe. Subscriptions renew until canceled.",
  dataRequests: "Data protection requests",
  dataRequestsDesc: "GDPR/CCPA requests can be submitted from the Privacy Policy page. We verify identity before fulfilling requests and respond within the statutory deadlines.",
};

export default function TermsPage() {
  const t = useI18n(zh, en);
  const items = [
    { title: t.account, desc: t.accountDesc },
    { title: t.use, desc: t.useDesc },
    { title: t.liability, desc: t.liabilityDesc },
    { title: t.changes, desc: t.changesDesc },
    { title: t.payments, desc: t.paymentsDesc },
    { title: t.dataRequests, desc: t.dataRequestsDesc },
  ];
  return (
    <div className="min-h-screen bg-navy-950 text-white">
      <AppHeader showUser backTo="/" backLabel={t.back} />
      <main className="max-w-3xl mx-auto px-4 sm:px-6 py-10">
        <h1 className="text-2xl font-semibold mb-8">{t.title}</h1>
        <div className="space-y-4">
          {items.map((item) => (
            <section key={item.title} className="rounded-2xl border border-navy-800/50 bg-navy-900/70 p-5">
              <h2 className="text-sm font-semibold mb-2">{item.title}</h2>
              <p className="text-sm text-slate-400 leading-relaxed">{item.desc}</p>
            </section>
          ))}
        </div>
        <div className="flex gap-4 mt-6 text-xs">
          <Link href="/privacy" className="text-slate-400 hover:text-slate-200">Privacy</Link>
          <Link href="/data" className="text-slate-400 hover:text-slate-200">Data</Link>
        </div>
      </main>
    </div>
  );
}
