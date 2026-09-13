"use client";

import Link from "next/link";
import AppHeader from "@/components/app-header";
import { useI18n } from "@/lib/i18n";
import { PrivacyRequestForm } from "@/components/privacy-request-form";

const zh = {
  title: "隐私政策",
  back: "返回",
  local: "本地优先",
  localDesc: "你的账号、测评答案与成长记录保存在服务数据库中：自己运行 MindQuest 时是本机 SQLite 文件（dev.db），托管部署时是运营方在欧美区域的数据库。这些数据不会出售。",
  control: "你的控制权",
  controlDesc: "你可以在个人档案页导出全部数据，也可以一键删除账号和所有测评历史。",
  purpose: "用途说明",
  purposeDesc: "数据仅用于生成个人报告、成长建议和趋势分析，不做临床诊断，也不会出售给第三方。",
  thirdParty: "第三方",
  thirdPartyDesc: "仅当你主动配置支付、邮件等外部服务时，必要信息才会发送给对应服务商。",
  legalBasis: "法律依据",
  legalBasisDesc: "根据 GDPR，我们处理数据的法律依据包括：履行你使用服务所对应的合同、运营与保障服务的合法利益，以及法律义务（例如支付与税务记录）。",
  retention: "保留期限",
  retentionDesc: "测评与成长数据保留到删除账户或提出删除请求；支付与账单记录按税务法定期限由支付服务商保留；服务器日志保留 30 天。",
  subprocessors: "子处理者",
  subprocessorsDesc: "托管与支付由境外服务商处理：Vercel 或等效托管、Creem 或 Stripe 支付、可选的 OpenAI 兼容模型接口。你的测评数据默认只存在服务数据库中，除非你主动使用相应功能，否则不会发送给这些服务商。",
  transfers: "跨境传输",
  transfersDesc: "服务部署在欧美地区，数据不存储在中国大陆。欧盟/英国用户的数据由欧美服务商处理，并依赖其标准合同条款或等效保障。",
  rights: "你的权利",
  rightsDesc: "欧盟/英国居民可依 GDPR 请求访问、更正、删除、限制处理、可携带或反对处理；加州居民可依 CCPA/CPRA 请求访问、删除、更正并选择退出出售或共享；我们不出售也不共享个人信息。我们会在 30 天（GDPR）或 45 天（CCPA）内响应。",
  children: "儿童",
  childrenDesc: "本服务不面向 16 岁以下儿童，我们不会故意收集其数据。",
  complaints: "投诉",
  complaintsDesc: "你可以向所在地数据保护机构投诉；我们也欢迎先通过产品内支持或邮件联系我们直接解决。",
  contact: "如有疑问，可在产品内通过导出数据检查我们保存了什么。",
};

const en: typeof zh = {
  title: "Privacy Policy",
  back: "Back",
  local: "Local-first",
  localDesc: "Your account, assessment answers, and growth records are stored in the service's database: the local SQLite file (dev.db) when you run MindQuest yourself, or the operator's database in the US/EU on a hosted deployment. This data is never sold.",
  control: "Your control",
  controlDesc: "Export all your data from the profile page, or delete your account and all assessment history in one click.",
  purpose: "How data is used",
  purposeDesc: "Data is used only to generate personal reports, growth advice, and trend analysis. It is not a clinical diagnosis and is never sold.",
  thirdParty: "Third parties",
  thirdPartyDesc: "Only when you actively configure services such as payment or email is the necessary information shared with that provider.",
  legalBasis: "Legal bases",
  legalBasisDesc: "Under the GDPR we process data on the basis of contract performance, legitimate interests in operating and securing the service, and legal obligations such as payment and tax records.",
  retention: "Retention",
  retentionDesc: "Assessment and growth data is kept until you delete your account or request removal; payment records are kept by the payment provider for the statutory period; server logs are kept for 30 days.",
  subprocessors: "Subprocessors",
  subprocessorsDesc: "Hosting and payments are handled by overseas providers: Vercel or equivalent hosting, Creem or Stripe payments, and an optional OpenAI-compatible model API. Your assessment data stays in the service database and is not sent to these providers unless you actively use the corresponding feature.",
  transfers: "International transfers",
  transfersDesc: "The service is hosted in the US or Europe and data is not stored in mainland China. EU/UK data is processed by US/EU providers under their Standard Contractual Clauses or equivalent safeguards.",
  rights: "Your rights",
  rightsDesc: "EU/UK residents may access, correct, erase, restrict, port, or object under the GDPR. California residents may request access, deletion, correction, and opt out of sale or sharing under the CCPA/CPRA; we do not sell or share personal information. We respond within 30 days (GDPR) or 45 days (CCPA).",
  children: "Children",
  childrenDesc: "The service is not directed at children under 16, and we do not knowingly collect their data.",
  complaints: "Complaints",
  complaintsDesc: "You may lodge a complaint with your local data protection authority. We also welcome the chance to resolve the issue directly through in-app support or email.",
  contact: "Questions? Export your data in the app to see exactly what we keep.",
};

export default function PrivacyPage() {
  const t = useI18n(zh, en);
  const items = [
    { title: t.local, desc: t.localDesc },
    { title: t.control, desc: t.controlDesc },
    { title: t.purpose, desc: t.purposeDesc },
    { title: t.thirdParty, desc: t.thirdPartyDesc },
    { title: t.legalBasis, desc: t.legalBasisDesc },
    { title: t.retention, desc: t.retentionDesc },
    { title: t.subprocessors, desc: t.subprocessorsDesc },
    { title: t.transfers, desc: t.transfersDesc },
    { title: t.rights, desc: t.rightsDesc },
    { title: t.children, desc: t.childrenDesc },
    { title: t.complaints, desc: t.complaintsDesc },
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
          <PrivacyRequestForm />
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
