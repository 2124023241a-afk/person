"use client";

import Link from "next/link";
import AppHeader from "@/components/app-header";
import { useI18n } from "@/lib/i18n";
import {
  ArrowRight,
  BookOpen,
  Briefcase,
  CheckCircle2,
  FileText,
  FolderKanban,
  Gauge,
  Lock,
  ShieldCheck,
  Sparkles,
  Target,
} from "lucide-react";

const zh = {
  back: "返回",
  badge: "雇主视角预览 路 示例候选人，非真实数据",
  title: "招聘者会看到什么",
  subtitle: "候选人主动分享后，你看到的是能力证据与成长记录，而不是私人邮箱或原始答案。",
  candidate: "示例候选人",
  roleFit: "岗位匹配",
  strengths: "优势信号",
  gaps: "待验证项",
  evidenceTitle: "证据链",
  objective: "客观任务",
  portfolio: "作品集",
  learning: "学习记录",
  review: "成长复盘",
  sampleObjective: "6 项客观能力任务已完成，含反应时间与一致性数据。",
  samplePortfolio: "4 份可核验作品，附来源说明、能力标签与结果关键词。",
  sampleLearning: "3 门课程完成，12 个课时，5 次复习记录。",
  sampleReview: "连续 18 天成长记录，4 次每周复盘。",
  privacyTitle: "隐私边界",
  privacyDesc: "雇主只会看到候选人主动分享的画像；邮箱、原始答案和未授权数据始终不可见。",
  ctaTitle: "想在自己团队里看到真实候选人？",
  ctaDesc: "先让候选人完成测评并生成企业分享链接，再把链接交给招聘团队。",
  ctaPrimary: "了解企业方案",
  ctaSecondary: "查看平台证据",
  teamCta: "构建团队报告",
};

const en: typeof zh = {
  back: "Back",
  badge: "Employer view preview 路 Sample candidate, not real data",
  title: "What Employers See",
  subtitle: "After a candidate shares their profile, you see ability evidence and growth records, never private email or raw answers.",
  candidate: "Sample Candidate",
  roleFit: "Role fit",
  strengths: "Strength signals",
  gaps: "To verify",
  evidenceTitle: "Evidence chain",
  objective: "Objective tasks",
  portfolio: "Portfolio",
  learning: "Learning records",
  review: "Growth reviews",
  sampleObjective: "6 objective ability tasks completed with response time and consistency data.",
  samplePortfolio: "4 verifiable portfolio items with source notes, ability tags, and outcome keywords.",
  sampleLearning: "3 courses completed, 12 lessons, and 5 review rounds.",
  sampleReview: "18-day growth streak and 4 weekly reviews.",
  privacyTitle: "Privacy boundary",
  privacyDesc: "Employers see only what a candidate chooses to share. Email, raw answers, and unauthorized data stay invisible.",
  ctaTitle: "Want to see real candidates in your team?",
  ctaDesc: "Ask candidates to complete assessments and generate an enterprise share link, then hand the link to your hiring team.",
  ctaPrimary: "Explore Enterprise",
  ctaSecondary: "View platform evidence",
  teamCta: "Build a Team Report",
};

const ja: typeof zh = {
  back: "戻る",
  badge: "採用担当者ビュー 路 サンプル候補者、実データではありません",
  title: "採用担当者に表示される内容",
  subtitle: "候補者が共有した後は、能力の証拠と成長記録だけが表示されます。メールや生の回答は一切表示されません。",
  candidate: "サンプル候補者",
  roleFit: "ロール適合",
  strengths: "強みのシグナル",
  gaps: "要検証",
  evidenceTitle: "証拠チェーン",
  objective: "客観タスク",
  portfolio: "ポートフォリオ",
  learning: "学習記録",
  review: "成長レビュー",
  sampleObjective: "反応時間と一貫性を含む6つの客観能力タスクを完了。",
  samplePortfolio: "出典・能力タグ・成果キーワード付きの検証可能な4件のポートフォリオ。",
  sampleLearning: "3コース完了、12レッスン、5回の復習。",
  sampleReview: "18日間の連続記録と4回の週間レビュー。",
  privacyTitle: "プライバシーの境界",
  privacyDesc: "採用担当者には候補者が共有したプロフィールのみ表示され、メール・生の回答・未承認データは非表示です。",
  ctaTitle: "実際の候補者をチームで確認したいですか？",
  ctaDesc: "候補者にテストを受けてもらい、エンタープライズ共有リンクを作成した上で採用チームに渡します。",
  ctaPrimary: "エンタープライズを見る",
  ctaSecondary: "プラットフォームの証拠を見る",
  teamCta: "チームレポートを作る",
};

export default function EnterprisePreviewPage() {
  const t = useI18n(zh, en, ja);
  const stats = [
    { label: t.roleFit, value: "82%", icon: <Target className="w-4 h-4" />, accent: "text-indigo-400 bg-indigo-500/15" },
    { label: t.strengths, value: "4", icon: <Sparkles className="w-4 h-4" />, accent: "text-emerald-400 bg-emerald-500/15" },
    { label: t.gaps, value: "2", icon: <Gauge className="w-4 h-4" />, accent: "text-amber-400 bg-amber-500/15" },
  ];
  const evidence = [
    { label: t.objective, desc: t.sampleObjective, icon: <Gauge className="w-4 h-4" />, accent: "text-cyan-400 bg-cyan-500/15" },
    { label: t.portfolio, desc: t.samplePortfolio, icon: <FolderKanban className="w-4 h-4" />, accent: "text-teal-400 bg-teal-500/15" },
    { label: t.learning, desc: t.sampleLearning, icon: <BookOpen className="w-4 h-4" />, accent: "text-violet-400 bg-violet-500/15" },
    { label: t.review, desc: t.sampleReview, icon: <CheckCircle2 className="w-4 h-4" />, accent: "text-amber-400 bg-amber-500/15" },
  ];

  return (
    <div className="min-h-screen bg-navy-950 text-white">
      <AppHeader backTo="/enterprise" backLabel={t.back} />
      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-10 animate-fade-in">
        <div className="mb-8">
          <span className="mq-chip mb-3"><Lock className="w-3.5 h-3.5" />{t.badge}</span>
          <h1 className="text-3xl font-bold mb-3">{t.title}</h1>
          <p className="text-sm text-slate-400 leading-relaxed max-w-2xl">{t.subtitle}</p>
        </div>

        <section className="mq-surface rounded-xl p-6 mb-6">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 rounded-xl bg-indigo-500/15 text-indigo-400 flex items-center justify-center"><Briefcase className="w-5 h-5" /></span>
              <div>
                <h2 className="text-sm font-semibold">{t.candidate}</h2>
                <p className="text-[10px] text-slate-500">MQ-SAMPLE-2026</p>
              </div>
            </div>
            <span className="inline-flex items-center gap-1.5 text-[10px] px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              <ShieldCheck className="w-3 h-3" />{t.privacyTitle}
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {stats.map((item) => (
              <div key={item.label} className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
                <div className={"w-8 h-8 rounded-lg flex items-center justify-center mb-3 " + item.accent}>{item.icon}</div>
                <p className="text-xl font-semibold mq-numeral">{item.value}</p>
                <p className="text-[10px] text-slate-500 mt-1">{item.label}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-6">
          <div className="flex items-center gap-2 mb-4">
            <FileText className="w-4 h-4 text-cyan-400" />
            <h2 className="text-sm font-semibold">{t.evidenceTitle}</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {evidence.map((item) => (
              <div key={item.label} className="mq-surface rounded-xl p-5">
                <div className={"w-8 h-8 rounded-lg flex items-center justify-center mb-3 " + item.accent}>{item.icon}</div>
                <h3 className="text-xs font-semibold mb-1">{item.label}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-2xl mq-surface mq-surface-rich mq-accent-glow p-6 md:p-8 mb-6">
          <div className="flex items-center gap-2 mb-1">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <h2 className="text-sm font-semibold">{t.privacyTitle}</h2>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed max-w-2xl">{t.privacyDesc}</p>
        </section>

        <section className="rounded-2xl mq-surface mq-surface-rich p-6 md:p-8">
          <div className="flex flex-wrap items-center justify-between gap-5">
            <div className="min-w-0">
              <h2 className="text-base font-semibold mb-1">{t.ctaTitle}</h2>
              <p className="text-xs text-slate-400 leading-relaxed max-w-xl">{t.ctaDesc}</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href="/enterprise" data-track-event="enterprise_preview_primary" className="mq-primary-btn px-4 py-2 text-xs">{t.ctaPrimary}<ArrowRight className="w-3.5 h-3.5" /></Link>
              <Link href="/enterprise/team" data-track-event="enterprise_preview_team" className="mq-ghost-btn px-4 py-2 text-xs">{t.teamCta}</Link>
              <Link href="/evidence" className="mq-ghost-btn px-4 py-2 text-xs">{t.ctaSecondary}</Link>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
