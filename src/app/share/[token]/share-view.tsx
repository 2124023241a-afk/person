"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { LangToggle, useI18n, useLang } from "@/lib/i18n";
import ThemeToggle from "@/components/theme-toggle";
import type { JobFitReport } from "@/lib/job-fit";
import { JOB_ROLE_JA } from "@/lib/job-fit-ja";
import type { AbilityMetric } from "@/lib/ability-evidence";
import { Briefcase, Building2, CheckCircle2, ExternalLink, FolderKanban, ShieldCheck, Sparkles, Target, TrendingUp, UserRound } from "lucide-react";

export interface SharePortfolioItem {
  id: string;
  title: string;
  description: string;
  evidenceType: "project" | "certification" | "publication" | "artefact" | "work-sample";
  evidenceUrl: string;
  roleKey: string;
  abilityTags: string[];
  monthsActive: number;
  outcome: string;
  sourceNote: string;
  updatedAt: string;
}

const zh = {
  badge: "候选人人才档案",
  sharedOn: "分享时间",
  summary: "能力摘要",
  topRole: "最佳岗位匹配",
  fit: "匹配度",
  strengths: "核心优势",
  directions: "成长方向",
  disclaimerTitle: "关于这份档案",
  disclaimer: "本档案由 MindQuest 六项测评结果自动生成，用于招聘对话与职业探索参考，是参考信息之一，不构成临床诊断，也不应作为招聘决定的唯一依据。",
  cta: "在 MindQuest 了解自己的优势",
  ctaShort: "生成我的能力画像",
  enterpriseTitle: "企业能力证据",
  enterpriseDesc: "仅展示客观任务与专家评分证据，不包含主观自评。",
  credibility: "可信度指数",
  noEnterprise: "暂无可用于企业报告的能力证据。",
  tier: "等级",
  portfolioTitle: "作品集证据",
  portfolioDesc: "由用户提供并标注来源。企业可点击链接自行核验。",
  portfolioEmpty: "暂无作品集证据。",
  months: "个月",
  verifiable: "可验证链接",
  typeProject: "项目作品",
  typeCertification: "证书资质",
  typePublication: "发表成果",
  typeArtefact: "实物/数字作品",
  typeWorkSample: "工作样例",
  chainTitle: "证据链",
  chainDesc: "客观任务、作品集、课程与成长复盘共同支撑这份档案，来源可追溯。",
  chainObjective: "客观任务",
  chainPortfolio: "作品集",
  chainCourses: "完成课程",
  chainLessons: "学习小节",
  chainReviews: "成长复盘",
  chainStreak: "连续天数",
  enterpriseCtaTitle: "想要批量筛选与团队报告？",
  enterpriseCtaDesc: "MindQuest 企业版支持完整证据链、团队对比和候选人列表。",
  enterpriseCtaButton: "了解企业版",
  evidenceTitle: "平台证据背书",
  evidenceSamples: "累计样本",
  evidenceReviewed: "已审阅模块",
  evidenceRetest: "重测配对",
  evidenceContributors: "常模贡献者",
  evidenceLink: "查看平台证据",
};

const en: typeof zh = {
  badge: "Candidate Talent Profile",
  sharedOn: "Shared on",
  summary: "Capability Summary",
  topRole: "Best Role Match",
  fit: "Fit",
  strengths: "Signature Strengths",
  directions: "Growth Directions",
  disclaimerTitle: "About this profile",
  disclaimer: "This profile is generated automatically from MindQuest's six assessments. It supports hiring conversations and career exploration, and is not a clinical diagnosis or a sole basis for hiring decisions.",
  cta: "Discover your strengths on MindQuest",
  ctaShort: "Create my ability profile",
  enterpriseTitle: "Enterprise Ability Evidence",
  enterpriseDesc: "Objective and expert-scored evidence only. Self-report data is excluded.",
  credibility: "Credibility Index",
  noEnterprise: "No enterprise-ready ability evidence yet.",
  tier: "Tier",
  portfolioTitle: "Portfolio Evidence",
  portfolioDesc: "Provided by the user with source notes. Employers can click links to verify.",
  portfolioEmpty: "No portfolio evidence yet.",
  months: "months",
  verifiable: "Verifiable link",
  typeProject: "Project",
  typeCertification: "Certification",
  typePublication: "Publication",
  typeArtefact: "Artefact",
  typeWorkSample: "Work Sample",
  chainTitle: "Evidence Chain",
  chainDesc: "Objective tasks, portfolio, courses, and growth reviews together support this profile with traceable sources.",
  chainObjective: "Objective Tasks",
  chainPortfolio: "Portfolio",
  chainCourses: "Courses Done",
  chainLessons: "Lessons",
  chainReviews: "Reviews",
  chainStreak: "Day Streak",
  enterpriseCtaTitle: "Need bulk screening and team reports?",
  enterpriseCtaDesc: "MindQuest Enterprise adds full evidence chains, team comparison, and candidate lists.",
  enterpriseCtaButton: "Explore Enterprise",
  evidenceTitle: "Backed by platform evidence",
  evidenceSamples: "Total samples",
  evidenceReviewed: "Reviewed modules",
  evidenceRetest: "Retest pairs",
  evidenceContributors: "Norm contributors",
  evidenceLink: "View platform evidence",
};

const ja: typeof zh = {
  badge: "候補者タレントプロフィール",
  sharedOn: "共有日",
  summary: "能力概要",
  topRole: "最適ロール",
  fit: "適合度",
  strengths: "代表的な強み",
  directions: "成長方向",
  disclaimerTitle: "このプロフィールについて",
  disclaimer: "このプロフィールはMindQuestの評価結果から自動生成されます。採用対話とキャリア探索の参考であり、臨床診断や採用判断の唯一の根拠ではありません。",
  cta: "MindQuestで自分の強みを知る",
  ctaShort: "自分の能力プロフィールを作成",
  enterpriseTitle: "企業向け能力証拠",
  enterpriseDesc: "客観タスクと専門家スコアの証拠のみを表示します。自己申告データは除外されます。",
  credibility: "信頼性指数",
  noEnterprise: "企業レポートに利用できる能力証拠はまだありません。",
  tier: "ティア",
  portfolioTitle: "ポートフォリオ証拠",
  portfolioDesc: "ユーザーが提供し、出典を記載しています。リンクから企業側で確認できます。",
  portfolioEmpty: "ポートフォリオ証拠はまだありません。",
  months: "ヶ月",
  verifiable: "検証可能なリンク",
  typeProject: "プロジェクト",
  typeCertification: "資格",
  typePublication: "発表成果",
  typeArtefact: "作品",
  typeWorkSample: "業務サンプル",
  chainTitle: "証拠チェーン",
  chainDesc: "客観タスク、ポートフォリオ、コース、成長レビューが連携し、追跡可能な形でこのプロフィールを支えます。",
  chainObjective: "客観タスク",
  chainPortfolio: "ポートフォリオ",
  chainCourses: "完了コース",
  chainLessons: "学習レッスン",
  chainReviews: "振り返り",
  chainStreak: "連続日数",
  enterpriseCtaTitle: "一括スクリーニングとチームレポートが必要ですか？",
  enterpriseCtaDesc: "MindQuestエンタープライズは完全な証拠チェーン、チーム比較、候補者リストを提供します。",
  enterpriseCtaButton: "エンタープライズを見る",
  evidenceTitle: "プラットフォームのエビデンス",
  evidenceSamples: "累計サンプル",
  evidenceReviewed: "レビュー済み",
  evidenceRetest: "再テストペア",
  evidenceContributors: "常模貢献者",
  evidenceLink: "プラットフォームのエビデンスを見る",
};

export default function ShareProfileView({ name, sharedAt, report, ability, portfolio, evidenceChain }: { name: string; sharedAt: string; report: JobFitReport; ability: { metrics: AbilityMetric[]; credibilityIndex: number }; portfolio: SharePortfolioItem[]; evidenceChain: { objectiveTasks: number; portfolioItems: number; coursesDone: number; lessonsDone: number; reviews: number; streak: number } }) {
  const t = useI18n(zh, en, ja);
  const { lang } = useLang();
  const jaMode = lang === "ja";
  const zhMode = t === zh;
  const top = report.topRole;
  const sharedDate = new Date(sharedAt).toLocaleDateString(jaMode ? "ja-JP" : zhMode ? "zh-CN" : "en-US", { year: "numeric", month: "short", day: "numeric" });
  const [evidence, setEvidence] = useState({ samples: 0, reviewed: 0, pairs: 0, contributors: 0 });

  useEffect(() => {
    Promise.all([
      fetch("/api/validation").then((r) => (r.ok ? r.json() : null)),
      fetch("/api/norms").then((r) => (r.ok ? r.json() : null)),
    ]).then(([validation, norms]) => {
      const items = validation?.items || [];
      setEvidence({
        samples: items.reduce((sum: number, item: { sampleSize: number }) => sum + item.sampleSize, 0),
        reviewed: items.filter((item: { status: string }) => item.status === "reviewed" || item.status === "expert_reviewed").length,
        pairs: items.reduce((sum: number, item: { retest?: { pairs?: number } }) => sum + (item.retest?.pairs || 0), 0),
        contributors: typeof norms?.contributors === "number" ? norms.contributors : 0,
      });
    }).catch(() => {});
  }, []);

  return (
    <div className="min-h-screen bg-navy-950 text-white">
      <header className="sticky top-0 z-10 bg-navy-950/85 backdrop-blur-md border-b border-navy-800/60">
        <div className="max-w-4xl mx-auto px-6 h-14 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-md bg-indigo-500 flex items-center justify-center text-[10px] font-bold text-white">MQ</div>
            <span className="text-sm font-medium text-slate-300">MindQuest</span>
          </Link>
          <div className="flex items-center gap-1">
            <Link href="/" className="hidden sm:inline-flex items-center gap-1 text-[10px] px-2.5 py-1.5 rounded-lg bg-indigo-500 text-white font-semibold hover:bg-indigo-400 transition-colors">{t.ctaShort}</Link>
            <ThemeToggle />
            <LangToggle />
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-10 animate-fade-in">
        <section className="bg-navy-900/80 border border-navy-800/50 rounded-xl p-6 mb-6">
          <div className="flex items-center gap-2 mb-2">
            <Building2 className="w-4 h-4 text-indigo-400" />
            <span className="text-[10px] px-2 py-0.5 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 font-medium">{t.badge}</span>
          </div>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold mb-1">{name}</h1>
              <p className="text-xs text-slate-500">{t.sharedOn}: {sharedDate}</p>
            </div>
            <div className="text-right">
              <p className="text-[10px] text-slate-500 mb-1">{t.summary}</p>
              <p className="text-sm text-slate-300 max-w-md leading-relaxed">{jaMode ? report.enterpriseSummaryJa : zhMode ? report.enterpriseSummaryZh : report.enterpriseSummaryEn}</p>
            </div>
          </div>
          <div className="mt-5 flex justify-end">
            <Link href="/" className="mq-primary-btn px-4 py-2 text-xs">{t.ctaShort}</Link>
          </div>
        </section>

        <section className="bg-indigo-500/5 border border-indigo-500/20 rounded-xl p-5 mb-6">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
            <p className="text-xs font-semibold text-indigo-300 flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5" />
              {t.evidenceTitle}
            </p>
            <Link href="/evidence" className="text-[10px] text-indigo-400 hover:text-indigo-300 transition-colors">{t.evidenceLink}</Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {[
              { label: t.evidenceSamples, value: evidence.samples },
              { label: t.evidenceReviewed, value: evidence.reviewed },
              { label: t.evidenceRetest, value: evidence.pairs },
              { label: t.evidenceContributors, value: evidence.contributors },
            ].map((item) => (
              <div key={item.label} className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2.5">
                <p className="text-lg font-semibold text-slate-100 mq-numeral">{item.value}</p>
                <p className="text-[10px] text-slate-500 mt-0.5">{item.label}</p>
              </div>
            ))}
          </div>
        </section>

        {top && (
          <section className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
            <div className="bg-navy-900/80 border border-indigo-500/25 rounded-xl p-6 lg:col-span-2">
              <div className="flex items-center gap-2 mb-3">
                <TrendingUp className="w-4 h-4 text-indigo-400" />
                <h2 className="text-sm font-semibold">{t.topRole}</h2>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
                <div>
                  <p className="text-xl font-bold">{jaMode ? (JOB_ROLE_JA[top.role.key]?.nameJa || top.role.nameEn) : top.role.nameEn}{!jaMode && <span className="text-slate-500 text-sm font-medium ml-2">/ {top.role.nameZh}</span>}</p>
                  <p className="text-xs text-slate-400 mt-1">{jaMode ? (JOB_ROLE_JA[top.role.key]?.taglineJa || top.role.taglineEn) : `${top.role.taglineEn} · ${top.role.taglineZh}`}</p>
                </div>
                <div className="text-right">
                  <p className="text-3xl font-bold text-indigo-400">{top.fitScore}<span className="text-sm text-slate-500 font-medium">%</span></p>
                  <p className="text-[10px] text-slate-500">{t.fit}</p>
                </div>
              </div>
              <div className="h-2.5 bg-navy-850/50 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-indigo-500 to-emerald-400 rounded-full" style={{ width: top.fitScore + "%" }} />
              </div>
            </div>
            <div className="bg-navy-900/80 border border-navy-800/50 rounded-xl p-6">
              <div className="flex items-center gap-2 mb-3">
                <Sparkles className="w-4 h-4 text-emerald-400" />
                <h2 className="text-sm font-semibold">{t.strengths}</h2>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {top.strengths.map((s) => (
                  <span key={s.key} className="text-[10px] px-2 py-1 rounded-md bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">{jaMode ? s.labelJa : zhMode ? s.labelZh : s.labelEn}</span>
                ))}
              </div>
            </div>
          </section>
        )}

        <section className="bg-navy-900/80 border border-navy-800/50 rounded-xl p-6 mb-6">
          <div className="flex items-center gap-2 mb-4">
            <Briefcase className="w-4 h-4 text-amber-400" />
            <h2 className="text-sm font-semibold">{jaMode ? "役割適合" : zhMode ? "岗位匹配" : "Role Fit"}</h2>
          </div>
          <div className="space-y-4">
            {report.roles.slice(0, 6).map((r, i) => (
              <div key={r.role.key} className="flex items-center gap-4">
                <span className="w-5 text-xs text-slate-500 font-medium text-right shrink-0">{i + 1}</span>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-3 mb-1">
                    <p className="text-xs font-medium truncate">{jaMode ? (JOB_ROLE_JA[r.role.key]?.nameJa || r.role.nameEn) : r.role.nameEn}{!jaMode && <span className="text-slate-500 ml-1.5">/ {r.role.nameZh}</span>}</p>
                    <span className="text-xs font-semibold text-indigo-400">{r.fitScore}%</span>
                  </div>
                  <div className="h-1.5 bg-navy-850/50 rounded-full overflow-hidden">
                    <div className="h-full bg-indigo-500/80 rounded-full" style={{ width: r.fitScore + "%" }} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {report.directionsEn.length > 0 && (
          <section className="bg-navy-900/80 border border-navy-800/50 rounded-xl p-6 mb-6">
            <div className="flex items-center gap-2 mb-3">
              <Target className="w-4 h-4 text-emerald-400" />
              <h2 className="text-sm font-semibold">{t.directions}</h2>
            </div>
            <ul className="space-y-2">
              {(jaMode ? report.directionsJa : zhMode ? report.directionsZh : report.directionsEn).slice(0, 3).map((d, i) => (
                <li key={i} className="text-xs text-slate-400 leading-relaxed flex gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />{d}
                </li>
              ))}
            </ul>
          </section>
        )}

        <section className="bg-navy-900/80 border border-cyan-500/25 rounded-xl p-6 mb-6">
          <div className="flex items-center gap-2 mb-1">
            <TrendingUp className="w-4 h-4 text-cyan-400" />
            <h2 className="text-sm font-semibold">{t.enterpriseTitle}</h2>
          </div>
          <p className="text-xs text-slate-500 mb-4">{t.enterpriseDesc}</p>
          {ability.metrics.length === 0 ? (
            <p className="text-xs text-slate-500">{t.noEnterprise}</p>
          ) : (
            <>
              <div className="mb-4 flex items-center justify-between rounded-lg border border-white/10 bg-white/[0.03] px-4 py-3">
                <span className="text-xs text-slate-400">{t.credibility}</span>
                <span className="text-lg font-semibold text-cyan-300 mq-numeral">{ability.credibilityIndex}/100</span>
              </div>
              <div className="space-y-2">
                {ability.metrics.map((m) => (
                  <div key={m.key} className="flex items-center justify-between gap-3 rounded-lg border border-white/10 bg-white/[0.03] px-4 py-3">
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-slate-200">{jaMode ? m.labelJa : zhMode ? m.labelZh : m.labelEn}</p>
                      <p className="text-[10px] text-slate-500 mt-0.5 truncate">{jaMode ? (m.detailJa || m.detail) : zhMode ? (m.detailZh || m.detail) : m.detail}</p>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="text-sm font-semibold text-slate-200 mq-numeral">{Math.round(m.score)}</p>
                      <p className="text-[10px] text-cyan-400">{t.tier} {m.tier}</p>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </section>

        <section className="bg-navy-900/80 border border-emerald-500/25 rounded-xl p-6 mb-6">
          <div className="flex items-center gap-2 mb-1">
            <FolderKanban className="w-4 h-4 text-emerald-400" />
            <h2 className="text-sm font-semibold">{t.portfolioTitle}</h2>
          </div>
          <p className="text-xs text-slate-500 mb-4">{t.portfolioDesc}</p>
          {portfolio.length === 0 ? (
            <p className="text-xs text-slate-500">{t.portfolioEmpty}</p>
          ) : (
            <div className="space-y-2">
              {portfolio.map((item) => (
                <div key={item.id} className="rounded-lg border border-white/10 bg-white/[0.03] px-4 py-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                    <p className="text-xs font-medium text-slate-200 break-words">{item.title}</p>
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 shrink-0">
                      {item.evidenceType === "project" ? t.typeProject : item.evidenceType === "certification" ? t.typeCertification : item.evidenceType === "publication" ? t.typePublication : item.evidenceType === "artefact" ? t.typeArtefact : t.typeWorkSample}
                    </span>
                  </div>
                  {item.description && <p className="text-[10px] text-slate-500 leading-relaxed mb-1.5 break-words">{item.description}</p>}
                  <div className="flex flex-wrap items-center gap-2 text-[10px] text-slate-500">
                    {item.monthsActive > 0 && <span>{Math.round(item.monthsActive)} {t.months}</span>}
                    {item.abilityTags.map((tag) => (
                      <span key={tag} className="px-1.5 py-0.5 rounded bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">{tag}</span>
                    ))}
                    {item.roleKey && <span className="px-1.5 py-0.5 rounded bg-violet-500/10 text-violet-400 border border-violet-500/20">{item.roleKey}</span>}
                    {item.outcome && <span>{item.outcome}</span>}
                  </div>
                  {(item.evidenceUrl || item.sourceNote) && (
                    <div className="mt-2 flex flex-wrap items-center gap-3 text-[10px]">
                      {item.evidenceUrl && (
                        <a href={item.evidenceUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-emerald-400 hover:text-emerald-300">
                          <ExternalLink className="w-3 h-3" />{t.verifiable}
                        </a>
                      )}
                      {item.sourceNote && <span className="text-slate-500">{item.sourceNote}</span>}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </section>

        <section className="bg-navy-900/80 border border-indigo-500/25 rounded-xl p-6 mb-6">
          <div className="flex items-center gap-2 mb-1">
            <FolderKanban className="w-4 h-4 text-indigo-400" />
            <h2 className="text-sm font-semibold">{t.chainTitle}</h2>
          </div>
          <p className="text-xs text-slate-500 mb-4">{t.chainDesc}</p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
            {[
              { label: t.chainObjective, value: evidenceChain.objectiveTasks },
              { label: t.chainPortfolio, value: evidenceChain.portfolioItems },
              { label: t.chainCourses, value: evidenceChain.coursesDone },
              { label: t.chainLessons, value: evidenceChain.lessonsDone },
              { label: t.chainReviews, value: evidenceChain.reviews },
              { label: t.chainStreak, value: evidenceChain.streak },
            ].map((item) => (
              <div key={item.label} className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2.5">
                <p className="text-lg font-semibold text-slate-100 mq-numeral">{item.value}</p>
                <p className="text-[10px] text-slate-500 mt-0.5">{item.label}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-navy-900/80 border border-white/10 rounded-xl p-6 mb-6 flex flex-wrap items-center justify-between gap-4">
          <div className="min-w-0">
            <p className="text-sm font-semibold text-slate-200">{t.enterpriseCtaTitle}</p>
            <p className="text-xs text-slate-500 mt-1">{t.enterpriseCtaDesc}</p>
          </div>
          <Link href="/enterprise" className="mq-primary-btn px-4 py-2 text-xs shrink-0">{t.enterpriseCtaButton}<ExternalLink className="w-3.5 h-3.5" /></Link>
        </section>

        <section className="p-5 rounded-xl border border-navy-800/50 bg-navy-900/50 mb-6">
          <div className="flex items-center gap-2 mb-2">
            <UserRound className="w-4 h-4 text-slate-500" />
            <h3 className="text-xs font-semibold text-slate-400">{t.disclaimerTitle}</h3>
          </div>
          <p className="text-xs text-slate-500 leading-relaxed">{t.disclaimer}</p>
        </section>

        <div className="text-center pb-8">
          <Link href="/" className="mq-primary-btn px-5 py-2.5 text-xs">{t.cta}</Link>
        </div>
      </main>
    </div>
  );
}
