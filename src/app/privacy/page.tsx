"use client";

import Link from "next/link";
import AppHeader from "@/components/app-header";
import { useI18n } from "@/lib/i18n";

const zh = {
  title: "隐私政策",
  back: "返回",
  local: "本地优先",
  localDesc: "默认情况下，你的账号、测评答案与成长记录只保存在本机数据库（dev.db）中，不会自动上传到任何服务器。",
  control: "你的控制权",
  controlDesc: "你可以在个人档案页导出全部数据，也可以一键删除账号和所有测评历史。",
  purpose: "用途说明",
  purposeDesc: "数据仅用于生成个人报告、成长建议和趋势分析，不做临床诊断，也不会出售给第三方。",
  thirdParty: "第三方",
  thirdPartyDesc: "仅当你主动配置支付、邮件等外部服务时，必要信息才会发送给对应服务商。",
  contact: "如有疑问，可在产品内通过导出数据检查我们保存了什么。",
};

const en: typeof zh = {
  title: "Privacy Policy",
  back: "Back",
  local: "Local-first",
  localDesc: "By default your account, assessment answers, and growth records stay in the local database (dev.db) and are not uploaded anywhere.",
  control: "Your control",
  controlDesc: "Export all your data from the profile page, or delete your account and all assessment history in one click.",
  purpose: "How data is used",
  purposeDesc: "Data is used only to generate personal reports, growth advice, and trend analysis. It is not a clinical diagnosis and is never sold.",
  thirdParty: "Third parties",
  thirdPartyDesc: "Only when you actively configure services such as payment or email is the necessary information shared with that provider.",
  contact: "Questions? Export your data in the app to see exactly what we keep.",
};

export default function PrivacyPage() {
  const t = useI18n(zh, en);
  const items = [
    { title: t.local, desc: t.localDesc },
    { title: t.control, desc: t.controlDesc },
    { title: t.purpose, desc: t.purposeDesc },
    { title: t.thirdParty, desc: t.thirdPartyDesc },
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
        <p className="text-xs text-slate-500 mt-6">{t.contact}</p>
        <div className="flex gap-4 mt-6 text-xs">
          <Link href="/terms" className="text-slate-400 hover:text-slate-200">Terms</Link>
          <Link href="/data" className="text-slate-400 hover:text-slate-200">Data</Link>
        </div>
      </main>
    </div>
  );
}
