"use client";

import Link from "next/link";
import AppHeader from "@/components/app-header";
import { useEffect, useState } from "react";
import { useI18n, useLang } from "@/lib/i18n";
import type { ValidationItem } from "@/lib/validation";
import {
  ArrowRight,
  CheckCircle2,
  Database,
  FlaskConical,
  Layers,
  Repeat,
  ShieldCheck,
  Users,
} from "lucide-react";

const zh = {
  roadmapTitle: "验证路线图",
  roadmapDesc: "下面这些是接下来会持续公开、随数据增长而更新的信任资产。",
  roadmapItems: [
    "为核心测评募集 1,000+ 份样本",
    "发布重测信度与置信区间",
    "向研究机构开放研究者预览",
    "把常模贡献转化为公开百分位区间",
  ],
  back: "返回",
  badge: "公开证据 · 实时统计",
  title: "MindQuest 平台证据",
  subtitle: "测评模块、累计样本、专家审核、重测信度与常模贡献者，全部公开可见。",
  desc: "MindQuest 不是“再做一个测评网站”。每一份报告背后都有真实样本、可追溯的方法论和持续积累的重测数据，这些数字会随用户使用而增长。",
  modules: "测评模块",
  samples: "累计样本",
  reviewed: "已审阅模块",
  retestPairs: "重测配对",
  objective: "客观任务",
  contributors: "常模贡献者",
  whyTitle: "为什么这些数字值得看",
  whyData: "数据飞轮",
  whyDataDesc: "用户主动贡献匿名分数后，平台常模会越来越接近真实人群，百分位也会更可信。",
  whyReview: "专家审核",
  whyReviewDesc: "每个模块都记录验证状态、样本目标和审核备注，让“可信”不是一句宣传语。",
  whyObjective: "客观证据",
  whyObjectiveDesc: "N-Back、处理速度、任务切换、认知实验室等客观任务，给出可复测、可比较的表现数据。",
  tableTitle: "模块级验证明细",
  tableDesc: "样本数来自当前数据库中的真实完成记录；信度和重测配对会随数据积累持续更新。",
  name: "模块",
  construct: "构念",
  status: "状态",
  samplesLabel: "样本",
  reliability: "信度",
  retest: "重测",
  notReady: "待积累",
  ctaTitle: "你的数据也可以加入这份证据",
  ctaDesc: "完成测评并开启常模贡献，你的匿名结果会帮助平台常模变得更可信。",
  ctaPrimary: "开始免费测评",
  ctaEnterprise: "了解企业版",
  methodology: "查看方法论",
};

const en: typeof zh = {
  roadmapTitle: "Validation Roadmap",
  roadmapDesc: "These trust assets will keep growing and stay public as more data accumulates.",
  roadmapItems: [
    "Recruit 1,000+ samples per core assessment",
    "Publish retest reliability and confidence intervals",
    "Open a researcher preview for university collaboration",
    "Turn norm contributions into public percentile bands",
  ],
  back: "Back",
  badge: "Public evidence · Live stats",
  title: "MindQuest Platform Evidence",
  subtitle: "Modules, samples, expert reviews, retest reliability, and norm contributors - all public.",
  desc: "MindQuest is not another assessment website. Every report is backed by real samples, traceable methodology, and growing retest data that becomes more credible with every user.",
  modules: "Modules",
  samples: "Total samples",
  reviewed: "Reviewed modules",
  retestPairs: "Retest pairs",
  objective: "Objective tasks",
  contributors: "Norm contributors",
  whyTitle: "Why these numbers matter",
  whyData: "Data flywheel",
  whyDataDesc: "Anonymous score contributions make platform norms closer to real populations over time.",
  whyReview: "Expert review",
  whyReviewDesc: "Every module records validation status, sample targets, and reviewer notes.",
  whyObjective: "Objective evidence",
  whyObjectiveDesc: "N-Back, processing speed, task switching, and the cognitive lab produce retakeable performance data.",
  tableTitle: "Module-level validation details",
  tableDesc: "Sample counts come from real completed records in the current database; reliability and retest data grow over time.",
  name: "Module",
  construct: "Construct",
  status: "Status",
  samplesLabel: "Samples",
  reliability: "Reliability",
  retest: "Retest",
  notReady: "Needs data",
  ctaTitle: "Your data can join this evidence",
  ctaDesc: "Complete assessments and opt in to norm contribution to make platform percentiles more credible.",
  ctaPrimary: "Start Free Assessment",
  ctaEnterprise: "Explore Enterprise",
  methodology: "View methodology",
};

const ja: typeof zh = {
  roadmapTitle: "検証ロードマップ",
  roadmapDesc: "データが増えるにつれて継続的に公開される信頼資産です。",
  roadmapItems: [
    "主要テストごとに1,000件以上のサンプルを収集",
    "再テスト信頼性と信頼区間を公開",
    "大学連携のための研究者プレビューを開設",
    "ノーム貢献を公開パーセンタイル帯に変換",
  ],
  back: "戻る",
  badge: "公開エビデンス · リアルタイム統計",
  title: "MindQuest プラットフォームのエビデンス",
  subtitle: "評価モジュール、累計サンプル、専門家レビュー、再テスト信頼性、常模貢献者をすべて公開しています。",
  desc: "MindQuestは「もう一つの評価サイト」ではありません。すべてのレポートは実際のサンプル、追跡可能な方法論、成長し続ける再テストデータに支えられています。",
  modules: "評価モジュール",
  samples: "累計サンプル",
  reviewed: "レビュー済み",
  retestPairs: "再テストペア",
  objective: "客観タスク",
  contributors: "常模貢献者",
  whyTitle: "これらの数字が重要な理由",
  whyData: "データフライホイール",
  whyDataDesc: "匿名スコアの貢献により、プラットフォームの常模は実際の母集団に近づいていきます。",
  whyReview: "専門家レビュー",
  whyReviewDesc: "各モジュールは検証ステータス、サンプル目標、レビュー備考を記録しています。",
  whyObjective: "客観的エビデンス",
  whyObjectiveDesc: "N-Back、処理速度、タスク切替、認知ラボは再受験可能なパフォーマンスデータを生み出します。",
  tableTitle: "モジュール別の検証詳細",
  tableDesc: "サンプル数は現在のデータベースの実際の完了記録から取得しています。信頼性と再テストデータは時間とともに増加します。",
  name: "モジュール",
  construct: "構成概念",
  status: "ステータス",
  samplesLabel: "サンプル",
  reliability: "信頼性",
  retest: "再テスト",
  notReady: "データ待ち",
  ctaTitle: "あなたのデータもこの証拠に加われます",
  ctaDesc: "評価を完了し常模貢献をオンにすると、プラットフォームのパーセンタイルがより信頼できるものになります。",
  ctaPrimary: "無料で評価を始める",
  ctaEnterprise: "エンタープライズ版を見る",
  methodology: "方法論を見る",
};

export default function EvidencePage() {
  const t = useI18n(zh, en, ja);
  const { lang } = useLang();
  const [items, setItems] = useState<ValidationItem[]>([]);
  const [contributors, setContributors] = useState<number>(0);

  useEffect(() => {
    Promise.all([
      fetch("/api/validation").then((r) => (r.ok ? r.json() : null)),
      fetch("/api/norms").then((r) => (r.ok ? r.json() : null)),
    ]).then(([validation, norms]) => {
      if (validation?.items) setItems(validation.items);
      if (norms && typeof norms.contributors === "number") setContributors(norms.contributors);
    }).catch(() => {});
  }, []);

  const totalSamples = items.reduce((sum, item) => sum + item.sampleSize, 0);
  const reviewed = items.filter((item) => item.status === "reviewed" || item.status === "expert_reviewed").length;
  const retestPairs = items.reduce((sum, item) => sum + (item.retest?.pairs || 0), 0);
  const objectiveCount = items.filter((item) => ["cognitive", "cognitive-lab", "decision", "n-back", "processing-speed", "task-switching", "critical-thinking"].includes(item.key)).length;
  const statusText = (status: string) =>
    status === "reviewed" ? lang === "ja" ? "レビュー済み" : lang === "zh" ? "已审阅" : "Reviewed" :
    status === "expert_reviewed" ? lang === "ja" ? "専門家レビュー済み" : lang === "zh" ? "专家已审" : "Expert reviewed" :
    status === "needs_data" ? lang === "ja" ? "データ待ち" : lang === "zh" ? "待积累" : "Needs data" :
    lang === "ja" ? "下書き" : lang === "zh" ? "草稿" : "Draft";

  return (
    <div className="min-h-screen bg-navy-950 text-white">
      <AppHeader backTo="/" backLabel={t.back} />
      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="max-w-3xl mb-10">
          <span className="inline-flex items-center gap-1.5 text-[10px] px-2.5 py-1 rounded-full bg-indigo-500/15 text-indigo-300 border border-indigo-500/25 mb-4">
            <ShieldCheck className="w-3.5 h-3.5" />
            {t.badge}
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold leading-tight mb-4">{t.title}</h1>
          <p className="text-sm text-slate-300 leading-relaxed mb-2">{t.subtitle}</p>
          <p className="text-xs text-slate-500 leading-relaxed">{t.desc}</p>
        </div>

        <section className="mb-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {[
            { label: t.modules, value: items.length, icon: <Layers className="w-4 h-4" />, accent: "text-indigo-400 bg-indigo-500/10" },
            { label: t.samples, value: totalSamples, icon: <Database className="w-4 h-4" />, accent: "text-cyan-400 bg-cyan-500/10" },
            { label: t.reviewed, value: reviewed, icon: <CheckCircle2 className="w-4 h-4" />, accent: "text-emerald-400 bg-emerald-500/10" },
            { label: t.retestPairs, value: retestPairs, icon: <Repeat className="w-4 h-4" />, accent: "text-violet-400 bg-violet-500/10" },
            { label: t.objective, value: objectiveCount, icon: <FlaskConical className="w-4 h-4" />, accent: "text-amber-400 bg-amber-500/10" },
            { label: t.contributors, value: contributors, icon: <Users className="w-4 h-4" />, accent: "text-pink-400 bg-pink-500/10" },
          ].map((stat) => (
            <div key={stat.label} className="mq-surface rounded-xl p-4">
              <div className={"w-8 h-8 rounded-lg flex items-center justify-center mb-3 " + stat.accent}>{stat.icon}</div>
              <p className="text-xl font-semibold mq-numeral">{stat.value}</p>
              <p className="text-[10px] text-slate-500 mt-1">{stat.label}</p>
            </div>
          ))}
        </section>

        <section className="mb-10">
          <h2 className="text-lg font-semibold mb-5">{t.whyTitle}</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { title: t.whyData, desc: t.whyDataDesc, icon: <Database className="w-4 h-4" />, accent: "text-cyan-400 bg-cyan-500/10" },
              { title: t.whyReview, desc: t.whyReviewDesc, icon: <ShieldCheck className="w-4 h-4" />, accent: "text-emerald-400 bg-emerald-500/10" },
              { title: t.whyObjective, desc: t.whyObjectiveDesc, icon: <FlaskConical className="w-4 h-4" />, accent: "text-amber-400 bg-amber-500/10" },
            ].map((card) => (
              <div key={card.title} className="mq-surface rounded-xl p-5">
                <div className={"w-9 h-9 rounded-lg flex items-center justify-center mb-3 " + card.accent}>{card.icon}</div>
                <h3 className="text-sm font-semibold mb-2">{card.title}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">{card.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-10">
          <h2 className="text-lg font-semibold mb-2">{t.roadmapTitle}</h2>
          <p className="text-xs text-slate-500 mb-5">{t.roadmapDesc}</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {t.roadmapItems.map((item, i) => (
              <div key={item} className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/[0.02] px-4 py-3.5">
                <span className="w-7 h-7 rounded-lg bg-indigo-500/15 text-indigo-400 flex items-center justify-center text-xs font-semibold mq-numeral shrink-0">{i + 1}</span>
                <p className="text-xs text-slate-300 leading-relaxed">{item}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-10">
          <h2 className="text-lg font-semibold mb-2">{t.tableTitle}</h2>
          <p className="text-xs text-slate-500 mb-5">{t.tableDesc}</p>
          <div className="rounded-xl mq-surface overflow-hidden">
            <div className="hidden md:grid grid-cols-12 gap-3 px-5 py-3 border-b border-white/10 text-[10px] text-slate-500 uppercase tracking-wider">
              <span className="col-span-3">{t.name}</span>
              <span className="col-span-3">{t.construct}</span>
              <span className="col-span-2">{t.status}</span>
              <span className="col-span-2">{t.samplesLabel}</span>
              <span className="col-span-1">{t.reliability}</span>
              <span className="col-span-1">{t.retest}</span>
            </div>
            <div className="divide-y divide-white/5">
              {items.map((item) => (
                <div key={item.key} className="grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-3 px-5 py-3.5">
                  <span className="col-span-3 text-xs font-medium text-slate-200">{lang === "zh" ? item.nameZh : item.nameEn}</span>
                  <span className="col-span-3 text-[11px] text-slate-500 break-words">{item.construct}</span>
                  <span className="col-span-2 text-[11px]">
                    <span className={"px-2 py-0.5 rounded border text-[10px] " + (item.status === "expert_reviewed" ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/25" : item.status === "reviewed" ? "bg-cyan-500/10 text-cyan-400 border-cyan-500/25" : "bg-amber-500/10 text-amber-400 border-amber-500/20")}>{statusText(item.status)}</span>
                  </span>
                  <span className="col-span-2 text-[11px] text-slate-400 mq-numeral">{item.sampleSize}<span className="text-slate-600">/{item.sampleTarget}</span></span>
                  <span className="col-span-1 text-[11px] text-slate-400 mq-numeral">{item.reliability != null ? item.reliability : "—"}</span>
                  <span className="col-span-1 text-[11px] text-slate-400 mq-numeral">{item.retest?.reliability != null ? `${item.retest.reliability} · ${item.retest.pairs}` : t.notReady}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="rounded-2xl mq-surface mq-surface-rich mq-accent-glow p-6 md:p-8">
          <div className="flex flex-wrap items-center justify-between gap-5">
            <div className="min-w-0">
              <h2 className="text-base font-semibold mb-1">{t.ctaTitle}</h2>
              <p className="text-xs text-slate-400 leading-relaxed max-w-xl">{t.ctaDesc}</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href="/register" className="mq-primary-btn px-4 py-2 text-xs">{t.ctaPrimary}<ArrowRight className="w-3.5 h-3.5" /></Link>
              <Link href="/enterprise" className="mq-ghost-btn px-4 py-2 text-xs">{t.ctaEnterprise}</Link>
              <Link href="/methodology" className="mq-ghost-btn px-4 py-2 text-xs">{t.methodology}</Link>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
