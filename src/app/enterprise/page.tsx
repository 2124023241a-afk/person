"use client";

import Link from "next/link";
import AppHeader from "@/components/app-header";
import { useI18n } from "@/lib/i18n";
import { ArrowRight, Building2, Check, ClipboardCheck, Link2, Mail, ShieldCheck, Users } from "lucide-react";

const zh = {
  previewCta: "查看雇主视角",
  howTitle: "团队如何使用",
  howDesc: "从分享链接到更公平的招聘对话，只需要三步。",
  howSteps: [
    "候选人完成测评并分享链接",
    "团队查看客观证据与作品集",
    "对比画像，进行更公平的招聘讨论",
  ],
  evidenceLink: "查看平台证据",
  teamCta: "打开团队工作台",
  back: "返回",
  title: "MindQuest 企业版",
  subtitle: "用客观任务、作品集证据和成长记录，把候选人的能力判断从“感觉”变成“可核验”。",
  valueTitle: "企业能获得什么",
  values: [
    "客观能力证据：工作记忆、处理速度、任务切换、推理与判断校准，全部来自可复现的任务。",
    "可追溯作品集：候选人提交的项目、证书与成果链接，带来源说明，可逐项核验。",
    "持续学习记录：课程完成、成长复盘和连续行动，展示候选人是否真的在进步。",
    "团队级报告：把多份候选档案汇总成可比对的能力视图，减少主观偏差。",
  ],
  planTitle: "方案",
  planStarter: "Starter",
  planStarterPrice: "免费",
  planStarterDesc: "适合试用：查看候选人基础档案与单一作品集。",
  planStarterFeatures: ["候选人基础能力档案", "作品集证据查看", "企业分享链接", "90 天有效"],
  planTeam: "Team",
  planTeamPrice: "$99/月",
  planTeamDesc: "适合招聘团队：完整档案、证据链与团队对比。",
  planTeamFeatures: ["完整认知档案与趋势", "证据链与学习记录", "每月 20 份候选人解锁", "团队报告导出", "企业支持邮箱"],
  planScale: "Scale",
  planScalePrice: "定制",
  planScaleDesc: "适合批量招聘与人才池：API、候选人列表与合规审查。",
  planScaleFeatures: ["无限候选人解锁", "批量筛选与候选人列表", "API 接入与单点登录", "专属客户成功经理", "定制合规与审计"],
  chooseStarter: "免费开始",
  chooseTeam: "选择 Team",
  contactScale: "联系销售",
  ctaTitle: "还没有看到效果？",
  ctaDesc: "预约一次 20 分钟演示，我们帮你判断 MindQuest 企业版是否适合你的招聘流程。",
  ctaButton: "预约演示",
  contactEmail: "sales@mindquest.local",
  privacyNote: "企业版只展示候选人主动分享的信息，不包含邮箱、原始答案或未授权数据。MindQuest 用于支持招聘讨论，是参考信息之一，不应作为招聘决定的唯一依据。",
};

const en: typeof zh = {
  previewCta: "See the employer view",
  howTitle: "How Teams Use It",
  howDesc: "From share link to a fairer hiring conversation in three steps.",
  howSteps: [
    "Candidate completes assessments and shares a link",
    "Team reviews objective evidence and portfolio",
    "Compare profiles and have a fairer conversation",
  ],
  evidenceLink: "See platform evidence",
  teamCta: "Open Team Workbench",
  back: "Back",
  title: "MindQuest Enterprise",
  subtitle: "Turn candidate ability judgments from impressions into verifiable evidence with objective tasks, portfolio proof, and growth records.",
  valueTitle: "What Your Team Gets",
  values: [
    "Objective ability evidence from reproducible tasks: working memory, processing speed, task switching, reasoning, and judgment calibration.",
    "Traceable portfolio: candidate projects, certificates, and outcome links with source notes that can be verified item by item.",
    "Ongoing learning records: course completion, growth reviews, and consistent action show whether a candidate is actually improving.",
    "Team-level reporting: compare multiple candidate profiles in one view to reduce subjective bias.",
  ],
  planTitle: "Plans",
  planStarter: "Starter",
  planStarterPrice: "Free",
  planStarterDesc: "For trying it out: view candidate base profiles and individual portfolios.",
  planStarterFeatures: ["Candidate base ability profile", "Portfolio evidence view", "Enterprise share links", "90-day validity"],
  planTeam: "Team",
  planTeamPrice: "$99/mo",
  planTeamDesc: "For hiring teams: full profiles, evidence chains, and team comparison.",
  planTeamFeatures: ["Full cognitive profile and trends", "Evidence chain and learning records", "20 candidate unlocks per month", "Team report export", "Enterprise support email"],
  planScale: "Scale",
  planScalePrice: "Custom",
  planScaleDesc: "For volume hiring and talent pools: API, candidate lists, and compliance review.",
  planScaleFeatures: ["Unlimited candidate unlocks", "Bulk screening and candidate lists", "API access and SSO", "Dedicated success manager", "Custom compliance and audit"],
  chooseStarter: "Start Free",
  chooseTeam: "Choose Team",
  contactScale: "Contact Sales",
  ctaTitle: "Not sure yet?",
  ctaDesc: "Book a 20-minute demo and we will help you decide whether MindQuest Enterprise fits your hiring flow.",
  ctaButton: "Book a Demo",
  contactEmail: "sales@mindquest.local",
  privacyNote: "Enterprise shows only what a candidate shares. Email, raw answers, and unauthorized data are never exposed. MindQuest supports hiring conversations; it is one input, not the sole basis for a hiring decision.",
};

const ja: typeof zh = {
  previewCta: "採用担当者ビューを見る",
  howTitle: "チームでの使い方",
  howDesc: "共有リンクから、より公平な採用対話まで3つのステップです。",
  howSteps: [
    "候補者がテストを受け、リンクを共有",
    "チームが客観的証拠とポートフォリオを確認",
    "プロフィールを比較し、より公平な採用対話へ",
  ],
  evidenceLink: "プラットフォームの証拠を見る",
  teamCta: "チームワークベンチを開く",
  back: "戻る",
  title: "MindQuest エンタープライズ",
  subtitle: "客観タスク、ポートフォリオ証拠、成長記録で、候補者の能力判断を「印象」から「検証可能な証拠」へ変えます。",
  valueTitle: "チームが得られるもの",
  values: [
    "再現可能なタスクによる客観的能力証拠：作業記憶、処理速度、タスク切替、推論、判断校正。",
    "追跡可能なポートフォリオ：プロジェクト、資格、成果リンクに出典を添え、項目ごとに検証できます。",
    "継続的な学習記録：コース完了、成長レビュー、一貫した行動から、実際に成長しているかを確認できます。",
    "チームレベルのレポート：複数候補者を1画面で比較し、主観的バイアスを減らします。",
  ],
  planTitle: "プラン",
  planStarter: "Starter",
  planStarterPrice: "無料",
  planStarterDesc: "試用向け：候補者の基本プロフィールと個別ポートフォリオを確認できます。",
  planStarterFeatures: ["候補者の基本能力プロフィール", "ポートフォリオ証拠の閲覧", "企業共有リンク", "90日間有効"],
  planTeam: "Team",
  planTeamPrice: "$99/月",
  planTeamDesc: "採用チーム向け：完全なプロフィール、証拠チェーン、チーム比較。",
  planTeamFeatures: ["完全な認知プロフィールと推移", "証拠チェーンと学習記録", "月20件の候補者解放", "チームレポート出力", "エンタープライズサポート"],
  planScale: "Scale",
  planScalePrice: "カスタム",
  planScaleDesc: "大量採用・人材プール向け：API、候補者リスト、コンプライアンスレビュー。",
  planScaleFeatures: ["無制限の候補者解放", "一括スクリーニングと候補者リスト", "API接続とSSO", "専任カスタマーサクセス", "カスタムコンプライアンス監査"],
  chooseStarter: "無料で始める",
  chooseTeam: "Teamを選択",
  contactScale: "営業に問い合わせ",
  ctaTitle: "まだ迷っていますか？",
  ctaDesc: "20分のデモを予約し、MindQuestエンタープライズが採用フローに合うかをご確認ください。",
  ctaButton: "デモを予約",
  contactEmail: "sales@mindquest.local",
  privacyNote: "エンタープライズは候補者が共有した情報のみを表示します。メールや生の回答、未承認データは公開されません。MindQuestは採用対話を支援するものであり、採用判断の唯一の根拠ではありません。",
};

export default function EnterprisePage() {
  const t = useI18n(zh, en, ja);
  return (
    <div className="min-h-screen bg-navy-950 text-white">
      <AppHeader backTo="/" backLabel={t.back} />
      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-10 animate-fade-in">
        <div className="mq-page-head">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Building2 className="w-5 h-5 text-indigo-400" />
              <h1 className="text-2xl font-semibold">{t.title}</h1>
            </div>
            <p>{t.subtitle}</p>
          </div>
        </div>

        <section className="mq-surface mq-surface-rich rounded-xl p-6 mb-8">
          <div className="flex items-center gap-2 mb-4">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <h2 className="text-sm font-semibold">{t.valueTitle}</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {t.values.map((value, i) => (
              <div key={i} className="flex items-start gap-2.5 rounded-lg border border-white/10 bg-white/[0.03] px-4 py-3">
                <Check className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                <p className="text-xs text-slate-300 leading-relaxed">{value}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-8">
          <h2 className="text-lg font-semibold mb-1">{t.howTitle}</h2>
          <p className="text-xs text-slate-500 mb-5">{t.howDesc}</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {[
              { icon: <ClipboardCheck className="w-4 h-4" />, accent: "text-indigo-400 bg-indigo-500/15" },
              { icon: <Link2 className="w-4 h-4" />, accent: "text-cyan-400 bg-cyan-500/15" },
              { icon: <Users className="w-4 h-4" />, accent: "text-emerald-400 bg-emerald-500/15" },
            ].map((step, i) => (
              <div key={t.howSteps[i]} className="mq-surface rounded-xl p-5">
                <div className={"mq-icon-tile w-8 h-8 mb-3 " + step.accent}>{step.icon}</div>
                <p className="text-[10px] text-slate-500 mb-1">0{i + 1}</p>
                <p className="text-xs text-slate-300 leading-relaxed">{t.howSteps[i]}</p>
              </div>
            ))}
          </div>
          <div className="mt-4 flex flex-wrap gap-4">
            <Link href="/enterprise/preview" data-track-event="enterprise_preview" className="inline-flex items-center gap-1.5 text-xs text-indigo-400 hover:text-indigo-300 transition-colors">
              {t.previewCta}<ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <Link href="/evidence" data-track-event="enterprise_evidence" className="inline-flex items-center gap-1.5 text-xs text-cyan-400 hover:text-cyan-300 transition-colors">
              {t.evidenceLink}<ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <Link href="/enterprise/team" data-track-event="enterprise_team" className="inline-flex items-center gap-1.5 text-xs text-emerald-400 hover:text-emerald-300 transition-colors">
              {t.teamCta}<ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </section>

        <h2 className="text-lg font-semibold mb-4">{t.planTitle}</h2>
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-10">
          {[
            { name: t.planStarter, price: t.planStarterPrice, desc: t.planStarterDesc, features: t.planStarterFeatures, cta: t.chooseStarter, accent: "border-white/10", href: "/" },
            { name: t.planTeam, price: t.planTeamPrice, desc: t.planTeamDesc, features: t.planTeamFeatures, cta: t.chooseTeam, accent: "border-indigo-500/30", href: "/pricing" },
            { name: t.planScale, price: t.planScalePrice, desc: t.planScaleDesc, features: t.planScaleFeatures, cta: t.contactScale, accent: "border-white/10", href: `mailto:${t.contactEmail}` },
          ].map((plan) => (
            <div key={plan.name} className={"mq-surface rounded-xl p-6 flex flex-col " + plan.accent}>
              <p className="text-sm font-semibold text-slate-100 mb-1">{plan.name}</p>
              <p className="text-2xl font-bold text-indigo-300 mb-2">{plan.price}</p>
              <p className="text-xs text-slate-500 leading-relaxed mb-4">{plan.desc}</p>
              <ul className="space-y-2 mb-6">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2 text-xs text-slate-300 leading-relaxed">
                    <Check className="w-3.5 h-3.5 text-emerald-400 mt-0.5 shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>
              <Link href={plan.href} className="mq-primary-btn px-4 py-2 text-xs mt-auto self-start">{plan.cta}<ArrowRight className="w-3.5 h-3.5" /></Link>
            </div>
          ))}
        </section>

        <section className="mq-surface rounded-xl p-6 mb-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <Mail className="w-4 h-4 text-cyan-400" />
                <h2 className="text-sm font-semibold">{t.ctaTitle}</h2>
              </div>
              <p className="text-xs text-slate-400">{t.ctaDesc}</p>
            </div>
            <a href={`mailto:${t.contactEmail}`} data-track-event="enterprise_demo" className="mq-primary-btn px-4 py-2 text-xs shrink-0">{t.ctaButton}<ArrowRight className="w-3.5 h-3.5" /></a>
          </div>
        </section>

        <p className="text-[10px] text-slate-600 leading-relaxed max-w-2xl">{t.privacyNote}</p>
      </main>
    </div>
  );
}
