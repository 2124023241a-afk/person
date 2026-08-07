"use client";

import { useState } from "react";
import Link from "next/link";
import AppHeader from "@/components/app-header";
import { useI18n } from "@/lib/i18n";
import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react";

const QUESTIONS = [
  { key: "openness", labelEn: "I enjoy exploring new ideas.", labelZh: "我喜欢探索新想法。", labelJa: "新しいアイデアを探求するのが好きです。" },
  { key: "conscientiousness", labelEn: "I finish what I start.", labelZh: "我做事有始有终。", labelJa: "始めたことは最後までやり遂げます。" },
  { key: "extraversion", labelEn: "I feel energized around other people.", labelZh: "和他人相处让我更有能量。", labelJa: "人と過ごすことでエネルギーが湧きます。" },
  { key: "agreeableness", labelEn: "I care about other people's feelings.", labelZh: "我在意他人的感受。", labelJa: "相手の気持ちを大切にしています。" },
  { key: "stability", labelEn: "I stay calm under pressure.", labelZh: "压力下我依然保持冷静。", labelJa: "プレッシャーの下でも冷静さを保てます。" },
];

const zh = {
  title: "试用 Demo",
  sub: "用 5 个问题体验 MindQuest 的测评流程，完成后会展示一份示例报告。",
  step: "选择最符合你的程度",
  labels: ["完全不像我", "不太像", "一般", "比较像", "非常像我"],
  submit: "查看示例报告",
  resultTitle: "你的 Demo 画像",
  note: "这是演示结果，仅用于体验，不代表正式测评。",
  cta: "创建完整档案",
  ctaSub: "注册后完成 6 项正式测评，获得完整报告与成长计划。",
};

const en: typeof zh = {
  title: "Try the Demo",
  sub: "Experience MindQuest with five sample questions, then see a sample report.",
  step: "Choose how much this sounds like you",
  labels: ["Not me", "A little", "Neutral", "Somewhat me", "Very me"],
  submit: "See Sample Report",
  resultTitle: "Your Demo Profile",
  note: "This is a demo result for experience only, not a real assessment.",
  cta: "Create Your Full Profile",
  ctaSub: "Register and complete six real assessments for a full report and growth plan.",
};

const ja: typeof zh = {
  title: "デモを試す",
  sub: "5つのサンプル質問でMindQuestの体験を試し、サンプルレポートを確認できます。",
  step: "あなたに当てはまる程度を選んでください",
  labels: ["当てはまらない", "少し", "普通", "まあ当てはまる", "よく当てはまる"],
  submit: "サンプルレポートを見る",
  resultTitle: "あなたのデモプロフィール",
  note: "これは体験用のデモ結果であり、正式なテストではありません。",
  cta: "完全なプロフィールを作成",
  ctaSub: "登録して6つの正式テストを完了すると、完全なレポートと成長プランが得られます。",
};

export default function DemoPage() {
  const t = useI18n(zh, en, ja);
  const zhMode = t === zh;
  const jaMode = t === ja;
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);

  const done = Object.keys(answers).length;
  const scores = QUESTIONS.map((q) => {
    const score = answers[q.key] || 0;
    const pct = q.key === "stability" ? ((5 - score) / 4) * 100 : ((score - 1) / 4) * 100;
    return { key: q.key, label: jaMode ? q.labelJa : zhMode ? q.labelZh : q.labelEn, pct: Math.round(Math.max(0, Math.min(100, pct))) };
  });

  return (
    <div className="min-h-screen bg-navy-950 text-white">
      <AppHeader backTo="/" backLabel={zhMode ? "返回" : "Back"} />
      <main className="max-w-3xl mx-auto px-4 sm:px-6 py-10">
        <div className="mb-8 text-center">
          <div className="w-12 h-12 rounded-xl bg-indigo-500/15 text-indigo-400 flex items-center justify-center mx-auto mb-4"><Sparkles className="w-5 h-5" /></div>
          <h1 className="text-3xl font-semibold mb-2">{t.title}</h1>
          <p className="text-sm text-slate-400">{t.sub}</p>
        </div>

        {!submitted ? (
          <>
            <div className="space-y-4 mb-8">
              {QUESTIONS.map((q, i) => {
                const label = jaMode ? q.labelJa : zhMode ? q.labelZh : q.labelEn;
                return (
                  <div key={q.key} className="mq-surface rounded-2xl p-5">
                    <p className="text-sm font-medium mb-3">{i + 1}. {label}</p>
                    <div className="flex gap-1.5" role="radiogroup" aria-label={label}>
                      {[1, 2, 3, 4, 5].map((score) => (
                        <button
                          key={score}
                          onClick={() => setAnswers((prev) => ({ ...prev, [q.key]: score }))}
                          aria-pressed={answers[q.key] === score}
                          aria-label={t.labels[score - 1]}
                          className={"flex-1 h-10 rounded-lg border text-xs font-medium transition-colors " + (answers[q.key] === score ? "border-indigo-500 bg-indigo-500/15 text-indigo-300" : "border-slate-700 text-slate-500 hover:border-slate-500")}
                        >
                          {score}
                        </button>
                      ))}
                    </div>
                    <p className="text-[10px] text-slate-600 mt-2">{t.labels[0]} · {t.labels[4]}</p>
                  </div>
                );
              })}
            </div>
            <button
              onClick={() => setSubmitted(true)}
              disabled={done < QUESTIONS.length}
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-indigo-500 text-white text-sm font-semibold hover:bg-indigo-400 disabled:opacity-40 transition-colors"
            >
              {t.submit}<ArrowRight className="w-4 h-4" />
            </button>
          </>
        ) : (
          <div className="animate-fade-in">
            <div className="mq-surface rounded-2xl p-6 mb-6">
              <h2 className="text-sm font-semibold mb-5">{t.resultTitle}</h2>
              <div className="space-y-4">
                {scores.map((s) => (
                  <div key={s.key}>
                    <div className="flex items-center justify-between text-xs mb-1.5">
                      <span className="text-slate-200">{s.label}</span>
                      <span className="mq-numeral text-indigo-400">{s.pct}%</span>
                    </div>
                    <div className="h-2 bg-navy-850/50 rounded-full overflow-hidden">
                      <div className="h-full bg-indigo-500 rounded-full" style={{ width: s.pct + "%" }} />
                    </div>
                  </div>
                ))}
              </div>
              <p className="text-[10px] text-slate-500 mt-5 flex items-center gap-1"><CheckCircle2 className="w-3 h-3 text-emerald-400" />{t.note}</p>
            </div>
            <div className="rounded-2xl border border-indigo-500/20 bg-indigo-500/5 p-6 text-center">
              <h2 className="text-sm font-semibold mb-1">{t.cta}</h2>
              <p className="text-xs text-slate-400 mb-4">{t.ctaSub}</p>
              <Link href="/register" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-indigo-500 text-white text-sm font-semibold hover:bg-indigo-400 transition-colors">
                {t.cta}<ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
