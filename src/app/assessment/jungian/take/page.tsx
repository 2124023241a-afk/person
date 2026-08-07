"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import AppHeader from "@/components/app-header";
import { jungianQuestions, jungianDimensions } from "@/lib/questions/jungian";
import { showToast } from "@/lib/toast";
import { useI18n } from "@/lib/i18n";
import { ArrowLeft, ArrowRight } from "lucide-react";

const scaleZh = ["非常不同意", "不同意", "一般", "同意", "非常同意"];
const scaleEn = ["Strongly disagree", "Disagree", "Neutral", "Agree", "Strongly agree"];
const scaleJa = ["強く反対", "反対", "どちらでもない", "賛成", "強く賛成"];

const zh = {
  back: "返回",
  title: "荣格认知功能测试",
  previous: "上一题",
  next: "下一题",
  submitting: "提交中...",
  submit: "提交并查看结果",
  failed: "提交失败，请完成全部题目。",
  complete: "所有题目已完成",
};

const en: typeof zh = {
  back: "Assessment",
  title: "Jungian Cognitive Functions",
  previous: "Previous",
  next: "Next",
  submitting: "Submitting...",
  submit: "Submit & See Results",
  failed: "Submit failed. Complete every item first.",
  complete: "All items completed",
};

const ja: typeof zh = {
  back: "評価",
  title: "ユング認知機能テスト",
  previous: "前へ",
  next: "次へ",
  submitting: "送信中...",
  submit: "送信して結果を見る",
  failed: "送信に失敗しました。すべての項目を完了してください。",
  complete: "すべての項目が完了しました",
};

export default function JungianTake() {
  const router = useRouter();
  const t = useI18n(zh, en, ja);
  const zhMode = t === zh;
  const jaMode = t === ja;
  const scale = zhMode ? scaleZh : jaMode ? scaleJa : scaleEn;
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [submitting, setSubmitting] = useState(false);

  const question = jungianQuestions[current];
  const dim = jungianDimensions.find((d) => d.key === question.dimension);
  const answered = Object.keys(answers).length;
  const progress = Math.round((answered / jungianQuestions.length) * 100);
  const isLast = current === jungianQuestions.length - 1;
  const selected = answers[question.id] ?? null;

  async function submit() {
    if (answered < jungianQuestions.length) {
      showToast(t.failed, "error");
      return;
    }
    setSubmitting(true);
    const payload = jungianQuestions.map((q) => ({
      questionId: q.id,
      dimension: q.dimension,
      score: answers[q.id],
    }));
    const res = await fetch("/api/assessment/jungian", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ answers: payload }),
    });
    setSubmitting(false);
    if (res.ok) router.push("/report/jungian/latest");
    else showToast(t.failed, "error");
  }

  return (
    <div className="min-h-screen bg-navy-950 text-white">
      <AppHeader showUser backTo="/assessment/jungian" backLabel={t.back} />
      <main className="max-w-2xl mx-auto px-4 sm:px-6 py-8">
        <div className="mb-6">
          <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
            <span>{t.title}</span>
            <span className="mq-numeral">{current + 1}/{jungianQuestions.length} · {answered} ✓</span>
          </div>
          <div className="h-1.5 bg-navy-800 rounded-full overflow-hidden">
            <div className="h-full bg-violet-500 rounded-full transition-all" style={{ width: progress + "%" }} />
          </div>
        </div>

        <div className="mq-surface rounded-2xl p-6 mb-6">
          <p className="text-[10px] text-violet-400/80 mb-3">{zhMode ? dim?.labelZh : jaMode ? dim?.labelJa : dim?.label}</p>
          <h2 className="text-lg font-semibold leading-relaxed mb-6">{zhMode ? question.textZh : jaMode ? question.textJa : question.text}</h2>
          <div className="space-y-2">
            {scale.map((label, idx) => {
              const score = idx + 1;
              return (
                <button
                  key={label}
                  onClick={() => setAnswers((prev) => ({ ...prev, [question.id]: score }))}
                  className={
                    "flex w-full items-center justify-between rounded-xl border px-4 py-3 text-sm transition-colors " +
                    (selected === score
                      ? "border-violet-500/50 bg-violet-500/15 text-violet-200"
                      : "border-white/10 bg-white/[0.03] text-slate-300 hover:border-violet-500/30 hover:bg-violet-500/5")
                  }
                >
                  <span>{label}</span>
                  <span className="mq-numeral text-xs text-slate-500">{score}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex items-center justify-between gap-3">
          <button
            onClick={() => setCurrent((c) => Math.max(0, c - 1))}
            disabled={current === 0}
            className="mq-ghost-btn px-4 py-2 text-sm disabled:opacity-40"
          >
            <ArrowLeft className="w-3.5 h-3.5" />{t.previous}
          </button>
          {isLast ? (
            <button onClick={submit} disabled={submitting} className="mq-primary-btn px-5 py-2.5 text-sm">
              {submitting ? t.submitting : t.submit}<ArrowRight className="w-3.5 h-3.5" />
            </button>
          ) : (
            <button onClick={() => setCurrent((c) => Math.min(jungianQuestions.length - 1, c + 1))} className="mq-primary-btn px-5 py-2.5 text-sm">
              {t.next}<ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </main>
    </div>
  );
}
