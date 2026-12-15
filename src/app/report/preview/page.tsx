"use client";

import Link from "next/link";
import { Check, Crown } from "lucide-react";
import SampleRadar from "@/components/sample-radar";
import AssessmentInfoSection from "@/components/assessment-info-section";
import { LangToggle, useI18n, useLang } from "@/lib/i18n";
import ThemeToggle from "@/components/theme-toggle";
import { BIG_FIVE_INFO } from "@/lib/assessment-info";
import { getRecommendations } from "@/lib/recommendations";
import { recommendationsJa, recommendationTypeJa } from "@/lib/recommendations-ja";
import { recommendationsZh, recommendationTypeZh } from "@/lib/recommendations-zh";
import { bigFiveDimensions } from "@/lib/questions/big-five";

// Sample data for the report preview. Explicitly labeled as demo, not real results.
const sampleScores: Record<string, number> = {
  openness: 3.6,
  conscientiousness: 3.2,
  extraversion: 2.4,
  agreeableness: 4.0,
  neuroticism: 1.8,
};

const radarData = [
  { labelZh: "经验开放性", labelEn: "Openness", labelJa: "経験への開放性", value: 72 },
  { labelZh: "尽责性", labelEn: "Conscientiousness", labelJa: "誠実性", value: 64 },
  { labelZh: "外向性", labelEn: "Extraversion", labelJa: "外向性", value: 48 },
  { labelZh: "宜人性", labelEn: "Agreeableness", labelJa: "協調性", value: 80 },
  { labelZh: "情绪稳定性", labelEn: "Emotional Stability", labelJa: "感情的安定性", value: 36 },
];

const zh = {
  storeCta: "单次购买",
  proTitle: "你的 Pro 报告还会加入",
  proItems: [
    "六项测评综合画像与行动方案",
    "带周报与趋势的教练记忆",
    "职业差距分析与角色对比",
    "面向企业的证据链与作品集",
  ],
  pricingCta: "查看 Pro 方案",
  pricing: "会员方案",
  register: "免费开始测评",
  sampleBadge: "示例报告 · 演示数据，非真实测评结果",
  title: "大五人格示例报告",
  subtitle: "OCEAN 模型 · 真实报告包含你的个性化数据与全部解读",
  summaryTitle: "先看结论，再看维度",
  summarySub: "一份有用的报告应该先回答：你是什么样的人、这会影响什么、下一步可以做什么。",
  summaryPoint1: "用行为语言解释每个维度，而不是只给标签",
  summaryPoint2: "把得分放到人群常模与历史变化中理解",
  summaryPoint3: "将优势与成长空间连接到具体行动",
  profileTitle: "人格画像",
  dimensionTitle: "维度解读",
  recommendationTitle: "个性化推荐",
  ctaTitle: "这是你的示例报告",
  ctaDesc: "完成真实测评后，你将获得自己的完整报告：维度解读、百分位对照、历史趋势，以及基于你结果生成的个性化推荐。",
  ctaPrimary: "免费开始测评 →",
  backHome: "返回首页",
  veryHigh: "非常高",
  high: "较高",
  moderate: "中等",
  low: "较低",
  veryLow: "非常低",
  typeBook: "书籍",
  typeCourse: "课程",
  typeExercise: "练习",
  typeCareer: "职业方向",
};

const en: typeof zh = {
  storeCta: "Buy once",
  proTitle: "Your Pro report adds",
  proItems: [
    "Integrated six-assessment profile and action plan",
    "Coach memory with weekly reports and trends",
    "Career gap analysis and role comparison",
    "Employer-ready evidence chain and portfolio",
  ],
  pricingCta: "See Pro plans",
  pricing: "Membership",
  register: "Start Free Assessment",
  sampleBadge: "Sample report · Demo data, not a real assessment result",
  title: "Big Five Sample Report",
  subtitle: "OCEAN Model · Your real report includes personalized data and full interpretation",
  summaryTitle: "Read the conclusion before the dimensions",
  summarySub: "A useful report should answer what you are like, what it affects, and what you can do next.",
  summaryPoint1: "Explain each dimension through behavior, not a bare label",
  summaryPoint2: "Place scores in population norms and historical change",
  summaryPoint3: "Connect strengths and growth areas to concrete actions",
  profileTitle: "Personality Profile",
  dimensionTitle: "Dimension Breakdown",
  recommendationTitle: "Personalized Recommendations",
  ctaTitle: "This is your sample report",
  ctaDesc: "After completing a real assessment, you get a full report: dimension interpretation, percentile comparison, history trends, and personalized recommendations generated from your results.",
  ctaPrimary: "Start Free Assessment →",
  backHome: "Back to home",
  veryHigh: "Very High",
  high: "High",
  moderate: "Moderate",
  low: "Low",
  veryLow: "Very Low",
  typeBook: "Book",
  typeCourse: "Course",
  typeExercise: "Exercise",
  typeCareer: "Career",
};

const ja: typeof zh = {
  storeCta: "一度購入",
  proTitle: "Proレポートで追加される内容",
  proItems: [
    "6つのテストを統合したプロフィールと行動計画",
    "週次レポートとトレンドを持つコーチの記憶",
    "キャリアギャップ分析とロール比較",
    "企業向け証拠チェーンとポートフォリオ",
  ],
  pricingCta: "Proプランを見る",
  pricing: "メンバーシップ",
  register: "無料で評価を始める",
  sampleBadge: "サンプルレポート · デモデータであり、実際の評価結果ではありません",
  title: "ビッグファイブサンプルレポート",
  subtitle: "OCEANモデル · 実際のレポートにはあなたのパーソナライズデータと完全な解釈が含まれます",
  summaryTitle: "次元の前に、まず結論を",
  summarySub: "有用なレポートは、あなたの特徴、影響、次の行動を順に答えます。",
  summaryPoint1: "単なるラベルではなく、行動の言葉で各次元を説明",
  summaryPoint2: "スコアを集団の常模と変化の中で理解",
  summaryPoint3: "強みと成長領域を具体的な行動につなげる",
  profileTitle: "性格プロフィール",
  dimensionTitle: "次元の解釈",
  recommendationTitle: "パーソナライズされたおすすめ",
  ctaTitle: "これはあなたのサンプルレポートです",
  ctaDesc: "実際の評価を完了すると、次元解釈、百分位比較、履歴トレンド、あなたの結果から生成されたおすすめを含む完全なレポートが得られます。",
  ctaPrimary: "無料で評価を始める →",
  backHome: "ホームに戻る",
  veryHigh: "非常に高い",
  high: "高い",
  moderate: "中程度",
  low: "低い",
  veryLow: "非常に低い",
  typeBook: "書籍",
  typeCourse: "コース",
  typeExercise: "練習",
  typeCareer: "キャリア",
};

const interpretationsZh: Record<string, string> = {
  openness: "对新鲜想法和多元体验持开放态度，喜欢深度思考与探索。",
  conscientiousness: "平衡的自我管理：有目标感，也允许灵活调整。",
  extraversion: "偏内向偏好：在独处和小范围交流中更有能量。",
  agreeableness: "高宜人性：共情力强，擅长合作与化解冲突。",
  neuroticism: "情绪稳定性较高：压力下较从容，恢复快。",
};

const interpretationsEn: Record<string, string> = {
  openness: "Open to new ideas and varied experiences; enjoys depth and exploration.",
  conscientiousness: "Balanced self-management: goal-oriented while staying flexible.",
  extraversion: "Prefers quieter settings: recharges in solitude and small-group interaction.",
  agreeableness: "Highly agreeable: strong empathy, cooperation, and conflict resolution.",
  neuroticism: "Emotionally stable: calm under pressure and quick to recover.",
};

const interpretationsJa: Record<string, string> = {
  openness: "新しいアイデアや多様な経験に開かれ、深い思考と探求を好みます。",
  conscientiousness: "バランスの取れた自己管理：目標志向でありながら柔軟に調整できます。",
  extraversion: "静かな環境を好み、一人の時間や少人数の交流でエネルギーを回復します。",
  agreeableness: "協調性が高い：共感力、協力、対立解決に優れています。",
  neuroticism: "感情が安定しており、プレッシャーの中でも落ち着いて素早く回復します。",
};

const typeLabels: Record<string, keyof typeof zh> = {
  book: "typeBook",
  course: "typeCourse",
  exercise: "typeExercise",
  career: "typeCareer",
};

type LevelKey = "veryHigh" | "high" | "moderate" | "low" | "veryLow";

function level(s: number): { l: LevelKey; c: string } {
  const l: LevelKey = s >= 4.2 ? "veryHigh" : s >= 3.4 ? "high" : s >= 2.6 ? "moderate" : s >= 1.8 ? "low" : "veryLow";
  const c = s >= 4.2 ? "text-emerald-400" : s >= 3.4 ? "text-emerald-300" : s >= 2.6 ? "text-amber-400" : s >= 1.8 ? "text-orange-400" : "text-red-400";
  return { l, c };
}

export default function ReportPreview() {
  const t = useI18n(zh, en, ja);
  const zhMode = t === zh;
  const { lang } = useLang();
  const jaMode = lang === "ja";
  const recs = getRecommendations(sampleScores, 4);

  return (
    <div className="min-h-screen bg-[var(--mq-bg)] text-[var(--mq-text)]">
      <header className="sticky top-0 z-10 border-b border-[var(--mq-border)] bg-[var(--mq-header-bg)]">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 sm:px-6">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-md bg-[var(--mq-primary)] text-xs font-bold text-white">MQ</div>
            <span className="text-sm font-medium text-[var(--mq-text)]">MindQuest</span>
          </Link>
          <div className="flex items-center gap-1.5 sm:gap-3">
            <ThemeToggle />
            <LangToggle />
            <Link href="/pricing" className="hidden text-sm text-[var(--mq-muted)] hover:text-[var(--mq-text)] sm:inline">{t.pricing}</Link>
            <Link href="/register" className="mq-primary-btn whitespace-nowrap px-3 text-xs sm:px-4 sm:text-sm">{t.register}</Link>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-10">
        <div className="mb-8 max-w-3xl">
          <span className="mq-chip mb-3">{t.sampleBadge}</span>
          <h1 className="mq-display text-3xl leading-tight sm:text-4xl">{t.title}</h1>
          <p className="mt-3 text-sm leading-7 text-[var(--mq-muted)]">{t.subtitle}</p>
        </div>

        <section className="mb-10 grid gap-8 border-y border-[var(--mq-border)] py-7 lg:grid-cols-[minmax(0,1fr)_360px] lg:items-start">
          <div>
            <h2 className="mq-display text-2xl leading-tight">{t.summaryTitle}</h2>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-[var(--mq-muted)]">{t.summarySub}</p>
          </div>
          <div className="border-t border-[var(--mq-border)] pt-4 lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0">
            {[t.summaryPoint1, t.summaryPoint2, t.summaryPoint3].map((item, index) => (
              <div key={item} className="flex gap-3 border-b border-[var(--mq-border)] py-3 last:border-b-0">
                <span className="mq-numeral text-xs text-[var(--mq-muted)]">0{index + 1}</span>
                <span className="text-sm leading-6 text-[var(--mq-text)]">{item}</span>
              </div>
            ))}
          </div>
        </section>

        <div className="mq-surface mb-10 p-6 sm:p-8">
          <h2 className="text-sm font-semibold mb-6">{t.profileTitle}</h2>
          <div className="flex justify-center mb-4"><SampleRadar data={radarData} size={300} lang={jaMode ? "ja" : zhMode ? "zh" : "en"} /></div>
        </div>

        <div className="mb-10">
          <h2 className="text-sm font-semibold">{t.dimensionTitle}</h2>
          <div className="mt-3 border-t border-[var(--mq-border)]">
          {bigFiveDimensions.map(d => {
            const s = sampleScores[d.key];
            const pct = Math.round(s * 20);
            const lvl = level(s);
            return (
              <div key={d.key} className="border-b border-[var(--mq-border)] py-4">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2"><span className="text-sm font-medium">{jaMode ? d.labelJa : zhMode ? d.labelZh : d.label}</span>{!jaMode && <span className="text-xs text-slate-500">{zhMode ? d.label : d.labelZh}</span>}</div>
                  <div className="flex items-center gap-3"><span className={"text-xs font-medium " + lvl.c}>{t[lvl.l]}</span><span className="text-xs font-mono text-slate-300">{pct}%</span></div>
                </div>
                <div className="mq-progress w-full h-2"><div className="bg-indigo-500" style={{ width: pct + "%" }} /></div>
                <p className="mt-2 text-sm leading-6 text-[var(--mq-muted)]">{jaMode ? interpretationsJa[d.key] : zhMode ? interpretationsZh[d.key] : interpretationsEn[d.key]}</p>
              </div>
            );
          })}
          </div>
        </div>

        {recs.length > 0 && (
          <div className="mb-10">
            <h2 className="text-sm font-semibold mb-4">{t.recommendationTitle}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {recs.map((rec, i) => {
                const recJa = jaMode ? recommendationsJa[rec.title] : null;
                const recZh = zhMode ? recommendationsZh[rec.title] : null;
                const recText = recJa ? recJa : recZh ? recZh : null;
                const typeLabel = jaMode ? recommendationTypeJa[rec.type] : zhMode ? recommendationTypeZh[rec.type] : t[typeLabels[rec.type] || "typeCareer"];
                return (
                <div key={i} className="p-4 rounded-lg mq-surface">
                  <div className="flex items-center gap-2 mb-1">
                    <span className={"text-[10px] px-1.5 py-0.5 rounded font-medium " + (rec.type === "book" ? "bg-indigo-500/20 text-indigo-400" : rec.type === "course" ? "bg-emerald-500/20 text-emerald-400" : rec.type === "exercise" ? "bg-amber-500/20 text-amber-400" : "bg-pink-500/20 text-pink-400")}>{typeLabel}</span>
                    <span className="text-xs font-medium">{recText ? recText.title : rec.title}</span>
                  </div>
                  <p className="text-xs text-slate-500 leading-relaxed">{recText ? recText.description : rec.description}</p>
                </div>
                );
              })}
            </div>
          </div>
        )}

        <AssessmentInfoSection info={BIG_FIVE_INFO} />

        <section className="mb-10">
          <div className="flex items-center gap-2 mb-4">
            <Crown className="w-4 h-4 text-pink-400" />
            <h2 className="text-sm font-semibold">{t.proTitle}</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {t.proItems.map((item) => (
              <div key={item} className="flex items-start gap-2.5 rounded-lg border border-pink-500/20 bg-pink-500/5 px-4 py-3">
                <Check className="w-4 h-4 text-pink-400 mt-0.5 shrink-0" />
                <p className="text-xs text-slate-300 leading-relaxed">{item}</p>
              </div>
            ))}
          </div>
        </section>

        <div className="mb-10 rounded-lg border border-[var(--mq-border)] bg-[var(--mq-surface)] p-6 text-center sm:p-8">
          <h2 className="text-lg font-semibold mb-2">{t.ctaTitle}</h2>
          <p className="text-sm text-slate-400 mb-6 leading-relaxed">{t.ctaDesc}</p>
          <div className="flex flex-wrap gap-3 justify-center">
            <Link href="/register" data-track-event="sample_report_start" className="mq-primary-btn px-6 py-3">{t.ctaPrimary}</Link>
            <Link href="/report/store" data-track-event="sample_report_store" className="mq-ghost-btn px-6 py-3">{t.storeCta}</Link>
            <Link href="/pricing" data-track-event="sample_report_pricing" className="mq-ghost-btn px-6 py-3">{t.pricingCta}</Link>
            <Link href="/" className="mq-ghost-btn px-6 py-3">{t.backHome}</Link>
          </div>
        </div>
      </main>
    </div>
  );
}
