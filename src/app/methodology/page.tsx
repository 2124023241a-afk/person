"use client";

import Link from "next/link";
import AppHeader from "@/components/app-header";
import { useEffect, useState } from "react";
import { useI18n, useLang } from "@/lib/i18n";
import {
  AssessmentInfo,
  BIG_FIVE_INFO,
  BRAIN_DOMINANCE_INFO,
  CAPABILITY_INFO,
  CHARACTER_STRENGTHS_INFO,
  CHRONOTYPE_INFO,
  COGNITIVE_INFO,
  COGNITIVE_LAB_INFO,
  DECISION_INFO,
  EQ_INFO,
  FINANCIAL_INFO,
  INTERPERSONAL_INFO,
  JUNGIAN_INFO,
  LEARNING_STYLE_INFO,
  LIFESTYLE_INFO,
  MBTI_INFO,
  MI_INFO,
  N_BACK_INFO,
  PROCESSING_SPEED_INFO,
  RESILIENCE_INFO,
  RISK_INFO,
  SJT_INFO,
  TASK_SWITCHING_INFO,
  VALUES_INFO,
  WELLBEING_INFO,
} from "@/lib/assessment-info";
import { assessmentInfoZh } from "@/lib/assessment-info";
import { assessmentInfoJa } from "@/lib/assessment-info-ja";
import type { ValidationItem } from "@/lib/validation";
import { BookOpen, CheckCircle2, Database, FileText, FlaskConical, Layers, Repeat, Scale, ShieldCheck } from "lucide-react";

const zh = {
  dashboard: "返回",
  title: "方法论与验证",
  subtitle: "每一项测评的构念来源、改编说明、计分方式、局限与参考文献，全部公开。",
  intro:
    "MindQuest 不把测评做成黑箱。我们为每项工具公开其理论框架、题目构成、计分规则、有效性说明与已知局限，让结果可以被审查、被复现，也让你知道哪些结论可以认真对待、哪些只能作为参考。",
  principlesTitle: "四项验证原则",
  evidenceStatsTitle: "平台证据概览",
  evidenceStatsDesc: "这些数字会随用户真实贡献持续增长，也是 MindQuest 与其他测评工具最不同的地方。",
  statModules: "测评模块",
  statSamples: "累计样本",
  statReviewed: "已审阅模块",
  statRetestPairs: "重测配对",
  statObjective: "客观任务",
  principles: [
    "明确来源：每项测评都标注其灵感来源或改编自哪个公开研究框架。",
    "诚实标注：自评、客观任务、基准计算分别说明，不夸大测量精度。",
    "公开局限：常模、练习效应、社会赞许偏差等限制直接展示。",
    "不替代专业：所有结果用于个人成长参考，不构成临床或就业判断。",
  ],
  framework: "构念来源",
  items: "改编说明与题目构成",
  scoring: "计分方式",
  validity: "有效性与解释",
  limitations: "局限",
  references: "参考文献",
  disclaimerTitle: "免责声明",
  normsTitle: "平台常模与贡献",
  normsDesc: "当用户主动贡献时，MindQuest 会用匿名测评分数建立平台自有常模，让百分位从理论模型逐步变成真实样本。",
  normsContributors: "常模贡献者：{n}",
  disclaimer:
    "MindQuest 的结果仅用于个人发展与自我反思，不是临床、诊断或招聘筛选用工具，不应被用来做重大人生决策。",
  sectionsTitle: "测评清单",
  selfReport: "自评量表",
  objective: "客观任务",
  benchmark: "基准计算",
  backHome: "返回首页",
  privacy: "隐私政策",
  terms: "服务条款",
  data: "数据处理",
  evidence: "证据透明",
  validationStatus: "验证状态",
  validationSamples: "样本 {n}/{target}",
  validationReliability: "信度 {n}",
  validationRetest: "重测信度 {n} · {p} 组",
  statusDraft: "草稿",
  statusNeedsData: "待积累数据",
  statusReviewed: "已审核",
  statusExpert: "专家已审",
};

const en: typeof zh = {
  dashboard: "Dashboard",
  title: "Methodology & Validation",
  subtitle: "Every assessment discloses its construct source, adaptation, scoring, limitations, and references.",
  intro:
    "MindQuest does not treat assessment as a black box. We publish the theoretical framework, item construction, scoring rules, validity notes, and known limitations for every tool, so results can be reviewed, reproduced, and understood in context.",
  principlesTitle: "Four Validation Principles",
  evidenceStatsTitle: "Platform Evidence at a Glance",
  evidenceStatsDesc: "These numbers grow with real user contributions - the part of MindQuest that is hardest to copy.",
  statModules: "Modules",
  statSamples: "Total samples",
  statReviewed: "Reviewed modules",
  statRetestPairs: "Retest pairs",
  statObjective: "Objective tasks",
  principles: [
    "Clear provenance: every assessment names the published framework it adapts or draws inspiration from.",
    "Honest labeling: self-report, objective tasks, and benchmark calculations are clearly separated and never over-sold.",
    "Open limitations: norms, practice effects, and social desirability are shown directly.",
    "Not a substitute: results are for personal development, not clinical or employment decisions.",
  ],
  framework: "Construct Source",
  items: "Adaptation & Item Construction",
  scoring: "Scoring",
  validity: "Validity & Interpretation",
  limitations: "Limitations",
  references: "References",
  disclaimerTitle: "Disclaimer",
  normsTitle: "Platform Norms & Consent",
  normsDesc: "When users opt in, MindQuest uses anonymized assessment scores to build platform-owned norms, gradually moving percentiles from a theoretical model to a real sample.",
  normsContributors: "Norm contributors: {n}",
  disclaimer:
    "MindQuest results are for personal development and self-reflection. They are not clinical, diagnostic, or employment-screening instruments.",
  sectionsTitle: "Assessment Catalog",
  selfReport: "Self-report",
  objective: "Objective task",
  benchmark: "Benchmark calculation",
  backHome: "Back to home",
  privacy: "Privacy",
  terms: "Terms",
  data: "Data",
  evidence: "Evidence transparency",
  validationStatus: "Validation status",
  validationSamples: "Samples {n}/{target}",
  validationReliability: "Reliability {n}",
  validationRetest: "Retest r={n} · {p} pairs",
  statusDraft: "Draft",
  statusNeedsData: "Needs data",
  statusReviewed: "Reviewed",
  statusExpert: "Expert reviewed",
};

const ja: typeof zh = {
  dashboard: "ダッシュボード",
  title: "方法論と検証",
  subtitle: "すべての評価について、構成概念の由来、翻案、採点方法、限界、参考文献を公開しています。",
  intro:
    "MindQuestは評価をブラックボックスにしません。各ツールについて理論的枠組み、項目構成、採点規則、妥当性の注記、既知の限界を公開し、結果をレビュー・再現・文脈の中で理解できるようにしています。",
  principlesTitle: "4つの検証原則",
  evidenceStatsTitle: "プラットフォームのエビデンス概要",
  evidenceStatsDesc: "これらの数字は実際のユーザー貢献とともに増え続けます。最もコピーしにくい部分です。",
  statModules: "評価モジュール",
  statSamples: "累計サンプル",
  statReviewed: "レビュー済み",
  statRetestPairs: "再テストペア",
  statObjective: "客観タスク",
  principles: [
    "由来を明確に：各評価は翻案元または着想を得た公表済み研究枠組みを明記します。",
    "正直に表示：自己報告、客観的課題、基準計算を明確に分け、精度を誇張しません。",
    "限界を公開：常模、練習効果、社会的望ましさなどの制約を直接示します。",
    "専門的代替ではない：結果は個人の成長のためのものであり、臨床・雇用判断を目的としません。",
  ],
  framework: "構成概念の由来",
  items: "翻案と項目構成",
  scoring: "採点方法",
  validity: "妥当性と解釈",
  limitations: "限界",
  references: "参考文献",
  disclaimerTitle: "免責事項",
  normsTitle: "プラットフォーム常模と貢献",
  normsDesc: "ユーザーがオプトインすると、MindQuestは匿名化されたテストスコアを使ってプラットフォーム独自の常模を構築し、パーセンタイルを理論モデルから実際のサンプルへと徐々に移行します。",
  normsContributors: "常模貢献者：{n}",
  disclaimer:
    "MindQuestの結果は個人の成長と自己振り返りのためのものであり、臨床・診断・採用選考を目的としたものではありません。",
  sectionsTitle: "評価カタログ",
  selfReport: "自己報告",
  objective: "客観的課題",
  benchmark: "基準計算",
  backHome: "ホームに戻る",
  privacy: "プライバシーポリシー",
  terms: "利用規約",
  data: "データの取り扱い",
  evidence: "エビデンスの透明性",
  validationStatus: "検証ステータス",
  validationSamples: "サンプル {n}/{target}",
  validationReliability: "信頼性 {n}",
  validationRetest: "再テスト信頼性 {n} · {p}ペア",
  statusDraft: "下書き",
  statusNeedsData: "データ待ち",
  statusReviewed: "レビュー済み",
  statusExpert: "専門家レビュー済み",
};

const allInfo: Array<{ key: string; info: AssessmentInfo }> = [
  { key: "big-five", info: BIG_FIVE_INFO },
  { key: "multiple-intelligence", info: MI_INFO },
  { key: "cognitive", info: COGNITIVE_INFO },
  { key: "values", info: VALUES_INFO },
  { key: "eq", info: EQ_INFO },
  { key: "capability", info: CAPABILITY_INFO },
  { key: "mbti", info: MBTI_INFO },
  { key: "resilience", info: RESILIENCE_INFO },
  { key: "lifestyle", info: LIFESTYLE_INFO },
  { key: "financial", info: FINANCIAL_INFO },
  { key: "decision", info: DECISION_INFO },
  { key: "sjt", info: SJT_INFO },
  { key: "wellbeing", info: WELLBEING_INFO },
  { key: "interpersonal", info: INTERPERSONAL_INFO },
  { key: "risk", info: RISK_INFO },
  { key: "cognitive-lab", info: COGNITIVE_LAB_INFO },
  { key: "chronotype", info: CHRONOTYPE_INFO },
  { key: "brain-dominance", info: BRAIN_DOMINANCE_INFO },
  { key: "learning-style", info: LEARNING_STYLE_INFO },
  { key: "character-strengths", info: CHARACTER_STRENGTHS_INFO },
  { key: "n-back", info: N_BACK_INFO },
  { key: "processing-speed", info: PROCESSING_SPEED_INFO },
  { key: "task-switching", info: TASK_SWITCHING_INFO },
  { key: "jungian", info: JUNGIAN_INFO },
];

const kindOf = (key: string): "self-report" | "objective" | "benchmark" => {
  if (key === "cognitive" || key === "cognitive-lab" || key === "decision" || key === "n-back" || key === "processing-speed" || key === "task-switching") return "objective";
  if (key === "lifestyle" || key === "financial") return "benchmark";
  return "self-report";
};

export default function MethodologyPage() {
  const t = useI18n(zh, en, ja);
  const { lang } = useLang();
  const [normsCount, setNormsCount] = useState<number | null>(null);
  const [validationByKey, setValidationByKey] = useState<Record<string, ValidationItem>>({});

  useEffect(() => {
    fetch("/api/norms")
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (d && typeof d.contributors === "number") setNormsCount(d.contributors);
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    fetch("/api/validation")
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (d && Array.isArray(d.items)) {
          const next: Record<string, ValidationItem> = {};
          for (const item of d.items) next[item.key] = item;
          setValidationByKey(next);
        }
      })
      .catch(() => {});
  }, []);

  const statusLabel = (status: string) =>
    status === "reviewed" ? t.statusReviewed :
    status === "expert_reviewed" ? t.statusExpert :
    status === "needs_data" ? t.statusNeedsData : t.statusDraft;

  return (
    <div className="min-h-screen bg-navy-950 text-white">
      <AppHeader backTo="/" backLabel={t.dashboard} />
      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-10">
        <div className="mb-10">
          <span className="inline-flex items-center gap-1.5 text-[10px] px-2.5 py-1 rounded-full bg-indigo-500/15 text-indigo-300 border border-indigo-500/25 mb-4">
            <FlaskConical className="w-3.5 h-3.5" />
            {t.evidence}
          </span>
          <h1 className="text-3xl font-semibold mb-2">{t.title}</h1>
          <p className="text-sm text-slate-400 max-w-2xl">{t.subtitle}</p>
        </div>

        <section className="mb-10 rounded-xl mq-surface p-6">
          <p className="text-sm text-slate-300 leading-relaxed">{t.intro}</p>
          <h2 className="text-sm font-semibold mt-6 mb-3">{t.principlesTitle}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {t.principles.map((p, i) => (
              <div key={i} className="flex items-start gap-2.5 text-xs text-slate-400 leading-relaxed">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                <span>{p}</span>
              </div>
            ))}
          </div>
        </section>

        {Object.keys(validationByKey).length > 0 && (
          <section className="mb-10 rounded-xl mq-surface p-6">
            <div className="mq-section-head">
              <span className="w-1.5 h-1.5 rounded-full bg-teal-400/80 shrink-0" />
              <Database className="w-4 h-4 text-teal-400" />
              <h2 className="text-sm font-semibold">{t.evidenceStatsTitle}</h2>
            </div>
            <p className="text-xs text-slate-500 mb-5">{t.evidenceStatsDesc}</p>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
              {[
                { label: t.statModules, value: Object.keys(validationByKey).length, icon: <Layers className="w-4 h-4" />, accent: "text-indigo-400 bg-indigo-500/10" },
                { label: t.statSamples, value: Object.values(validationByKey).reduce((sum, item) => sum + item.sampleSize, 0), icon: <Database className="w-4 h-4" />, accent: "text-cyan-400 bg-cyan-500/10" },
                { label: t.statReviewed, value: Object.values(validationByKey).filter((item) => item.status === "reviewed" || item.status === "expert_reviewed").length, icon: <CheckCircle2 className="w-4 h-4" />, accent: "text-emerald-400 bg-emerald-500/10" },
                { label: t.statRetestPairs, value: Object.values(validationByKey).reduce((sum, item) => sum + (item.retest?.pairs || 0), 0), icon: <Repeat className="w-4 h-4" />, accent: "text-violet-400 bg-violet-500/10" },
                { label: t.statObjective, value: allInfo.filter(({ key }) => kindOf(key) === "objective").length, icon: <FlaskConical className="w-4 h-4" />, accent: "text-amber-400 bg-amber-500/10" },
              ].map((stat) => (
                <div key={stat.label} className="rounded-xl border border-navy-800/50 bg-navy-950/50 p-4">
                  <div className={"w-8 h-8 rounded-lg flex items-center justify-center mb-3 " + stat.accent}>{stat.icon}</div>
                  <p className="text-lg font-semibold text-slate-100 mq-numeral">{stat.value}</p>
                  <p className="text-[10px] text-slate-500 mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        <h2 className="text-lg font-semibold mb-4">{t.sectionsTitle}</h2>
        <div className="space-y-5">
          {allInfo.map(({ key, info }) => {
            const infoZh = assessmentInfoZh[key];
            const infoJa = assessmentInfoJa[key];
            const i = lang === "ja" && infoJa ? infoJa : lang === "zh" && infoZh ? infoZh : info;
            const kind = kindOf(key);
            const kindText = kind === "objective" ? t.objective : kind === "benchmark" ? t.benchmark : t.selfReport;
            return (
              <details key={key} className="group rounded-xl mq-surface">
                <summary className="cursor-pointer select-none px-5 py-4 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-sm font-semibold text-slate-100">{i.name}</span>
                      <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-500/15 text-slate-400 border border-slate-500/20 shrink-0">{kindText}</span>
                      {validationByKey[key] && (
                        <span className={"text-[10px] px-1.5 py-0.5 rounded border shrink-0 " + (validationByKey[key].status === "expert_reviewed" ? "bg-emerald-500/15 text-emerald-400 border-emerald-500/25" : validationByKey[key].status === "reviewed" ? "bg-cyan-500/15 text-cyan-400 border-cyan-500/25" : "bg-amber-500/10 text-amber-400 border-amber-500/20")}>
                          {statusLabel(validationByKey[key].status)}
                        </span>
                      )}
                    </div>
                    <p className="text-[11px] text-slate-500 truncate">{i.subtitle}</p>
                  </div>
                  <FileText className="w-4 h-4 text-slate-500 group-open:text-indigo-400 shrink-0" />
                </summary>
                <div className="px-5 pb-5 space-y-4 text-xs text-slate-400 leading-relaxed">
                  {validationByKey[key] && (
                    <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3.5">
                      <p className="flex items-center gap-1.5 text-slate-300 font-medium mb-1.5"><FlaskConical className="w-3.5 h-3.5 text-violet-400" />{t.validationStatus}</p>
                      <p className="text-slate-400">{t.validationSamples.replace("{n}", String(validationByKey[key].sampleSize)).replace("{target}", String(validationByKey[key].sampleTarget))}</p>
                      {validationByKey[key].reliability != null && (
                        <p className="text-slate-400 mt-1">{t.validationReliability.replace("{n}", String(validationByKey[key].reliability))}</p>
                      )}
                      {validationByKey[key].retest?.reliability != null && (
                        <p className="text-slate-400 mt-1">{t.validationRetest.replace("{n}", String(validationByKey[key].retest.reliability)).replace("{p}", String(validationByKey[key].retest.pairs))}</p>
                      )}
                      {validationByKey[key].review?.notes && <p className="text-slate-500 mt-1">{validationByKey[key].review.notes}</p>}
                    </div>
                  )}
                  <div>
                    <p className="flex items-center gap-1.5 text-slate-300 font-medium mb-1"><BookOpen className="w-3.5 h-3.5" />{t.framework}</p>
                    <p>{i.framework}</p>
                  </div>
                  <div>
                    <p className="flex items-center gap-1.5 text-slate-300 font-medium mb-1"><FileText className="w-3.5 h-3.5" />{t.items}</p>
                    <p>{i.items}</p>
                  </div>
                  <div>
                    <p className="flex items-center gap-1.5 text-slate-300 font-medium mb-1"><Scale className="w-3.5 h-3.5" />{t.scoring}</p>
                    <p>{i.scoring}</p>
                  </div>
                  <div>
                    <p className="flex items-center gap-1.5 text-slate-300 font-medium mb-1"><CheckCircle2 className="w-3.5 h-3.5" />{t.validity}</p>
                    <p>{i.validity}</p>
                  </div>
                  <div>
                    <p className="text-slate-300 font-medium mb-1">{t.limitations}</p>
                    <ul className="list-disc pl-4 space-y-1">
                      {i.limitations.map((l, idx) => <li key={idx}>{l}</li>)}
                    </ul>
                  </div>
                  <div>
                    <p className="text-slate-300 font-medium mb-1">{t.references}</p>
                    <ul className="list-disc pl-4 space-y-1">
                      {i.references.map((r, idx) => <li key={idx}>{r}</li>)}
                    </ul>
                  </div>
                </div>
              </details>
            );
          })}
        </div>

        <div className="mt-10 rounded-xl bg-violet-500/10 border border-violet-500/20 p-5 flex items-start gap-3">
          <ShieldCheck className="w-4 h-4 text-violet-400 mt-0.5 shrink-0" />
          <div>
            <p className="text-xs font-semibold text-violet-300 mb-1">{t.normsTitle}</p>
            <p className="text-xs text-violet-400/90 leading-relaxed mb-2">{t.normsDesc}</p>
            <p className="text-[10px] text-slate-400">{t.normsContributors.replace("{n}", String(normsCount ?? 0))}</p>
          </div>
        </div>

        <div className="mt-10 rounded-xl bg-amber-500/10 border border-amber-500/20 p-5 flex items-start gap-3">
          <ShieldCheck className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
          <div>
            <p className="text-xs font-semibold text-amber-300 mb-1">{t.disclaimerTitle}</p>
            <p className="text-xs text-amber-400/90 leading-relaxed">{t.disclaimer}</p>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-4 text-xs text-slate-500">
          <Link href="/privacy" className="hover:text-slate-300 transition-colors">{t.privacy}</Link>
          <Link href="/terms" className="hover:text-slate-300 transition-colors">{t.terms}</Link>
          <Link href="/data" className="hover:text-slate-300 transition-colors">{t.data}</Link>
          <Link href="/" className="hover:text-slate-300 transition-colors ml-auto">{t.backHome}</Link>
        </div>
      </main>
    </div>
  );
}
