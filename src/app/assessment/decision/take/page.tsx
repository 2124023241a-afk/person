"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import AppHeader from "@/components/app-header";
import { showToast } from "@/lib/toast";
import TestGuide from "@/components/test-guide";
import TestProgress from "@/components/test-progress";
import QuestionNav from "@/components/question-nav";
import { useI18n, useLang } from "@/lib/i18n";
import { createStorageStore } from "@/lib/local-storage";
import { DECISION_QUESTIONS, TIME_PREFERENCE_PAIRS } from "@/lib/questions/decision";
import { DECISION_QUESTIONS_ZH, TIME_PREFERENCE_PAIRS_ZH } from "@/lib/questions/decision-zh";
import { DECISION_QUESTIONS_JA, TIME_PREFERENCE_PAIRS_JA } from "@/lib/questions/decision-ja";
import { ArrowLeft, ArrowRight } from "lucide-react";

const answersStore = createStorageStore<Record<number, { option: number; confidence: number }>>(
  "mindquest-decision-answers",
  (raw) => {
    if (!raw) return null;
    try {
      const parsed = JSON.parse(raw) as Record<number, { option: number; confidence: number }>;
      return parsed && Object.keys(parsed).length > 0 ? parsed : null;
    } catch {
      return null;
    }
  }
);
const timeStore = createStorageStore<Record<number, "now" | "later">>(
  "mindquest-decision-time",
  (raw) => {
    if (!raw) return null;
    try {
      const parsed = JSON.parse(raw) as Record<number, "now" | "later">;
      return parsed && Object.keys(parsed).length > 0 ? parsed : null;
    } catch {
      return null;
    }
  }
);

const CONFIDENCE_OPTIONS = [50, 60, 70, 80, 90, 100];

const zh = {
  back: "返回",
  title: "决策校准与时间偏好",
  part1: "第一部分：判断题与自信度",
  part1Desc: "先选答案，再选你认为正确的把握（50% 表示猜，100% 表示确定）。",
  part2: "第二部分：时间偏好",
  part2Desc: "每道题二选一，选你真正会接受的方案。",
  submit: "提交并查看报告",
  submitting: "提交中...",
  submitFailed: "请完成所有题目。",
  confidence: "自信度",
  choose: "选择",
  guideTitle: "作答说明",
  guideItems: [
    "先凭第一直觉选择答案，再选择自信度。",
    "自信度 50% 表示猜，100% 表示完全确定；校准度看的就是这个差距。",
  ],
  guideNote: "常识题仅用于测量判断风格，不衡量专业知识。",
  progressLabel: "作答进度",
};

const en: typeof zh = {
  back: "Assessment",
  title: "Decision Calibration & Time Preference",
  part1: "Part 1: Knowledge & Confidence",
  part1Desc: "Pick an answer, then rate how confident you are (50% = guessing, 100% = certain).",
  part2: "Part 2: Time Preference",
  part2Desc: "Choose the option you would actually accept.",
  submit: "Submit & See Report",
  submitting: "Submitting...",
  submitFailed: "Please complete all questions.",
  confidence: "Confidence",
  choose: "Choose",
  guideTitle: "How to Answer",
  guideItems: [
    "Pick an answer with your first instinct, then rate confidence.",
    "50% means guessing, 100% means certain. Calibration measures exactly this gap.",
  ],
  guideNote: "Knowledge items only measure judgment style, not expertise.",
  progressLabel: "Progress",
};

const ja: typeof zh = {
  back: "テスト",
  title: "意思決定キャリブレーションと時間選好",
  part1: "パート1：知識と自信度",
  part1Desc: "答えを選び、自信度を評価してください（50%は推測、100%は確信）。",
  part2: "パート2：時間選好",
  part2Desc: "実際に受け入れる方を選んでください。",
  submit: "送信してレポートを見る",
  submitting: "送信中...",
  submitFailed: "すべての質問に回答してください。",
  confidence: "自信度",
  choose: "選択",
  guideTitle: "回答のしかた",
  guideItems: [
    "最初の直感で答えを選び、その後で自信度を選びます。",
    "50%は推測、100%は確信。キャリブレーションはこの差を測ります。",
  ],
  guideNote: "知識問題は判断スタイルを測るもので、専門知識を測るものではありません。",
  progressLabel: "進捗",
};

export default function DecisionTake() {
  const router = useRouter();
  const t = useI18n(zh, en, ja);
  const { lang } = useLang();
  const jaMode = lang === "ja";
  const zhMode = t === zh;
  const [answers, setAnswers] = useState<Record<number, { option: number; confidence: number }>>(() => answersStore.get() || {});
  const [timeChoices, setTimeChoices] = useState<Record<number, "now" | "later">>(() => timeStore.get() || {});
  const [submitting, setSubmitting] = useState(false);

  function setAnswer(id: number, option: number) {
    setAnswers((prev) => {
      const next = { ...prev, [id]: { option, confidence: prev[id]?.confidence ?? 50 } };
      answersStore.write(next);
      return next;
    });
  }
  function setConfidence(id: number, confidence: number) {
    setAnswers((prev) => {
      const next = { ...prev, [id]: { option: prev[id]?.option ?? 0, confidence } };
      answersStore.write(next);
      return next;
    });
  }
  function setTimeChoice(id: number, value: "now" | "later") {
    setTimeChoices((prev) => {
      const next = { ...prev, [id]: value };
      timeStore.write(next);
      return next;
    });
  }

  async function handleSubmit() {
    if (Object.keys(answers).length !== DECISION_QUESTIONS.length || Object.keys(timeChoices).length !== TIME_PREFERENCE_PAIRS.length) {
      showToast(t.submitFailed, "error");
      return;
    }
    setSubmitting(true);
    const payload = DECISION_QUESTIONS.map((q) => ({
      questionId: q.id,
      option: answers[q.id].option,
      confidence: answers[q.id].confidence,
    }));
    const patientChoices = TIME_PREFERENCE_PAIRS.filter((p) => timeChoices[p.id] === "later").length;
    const res = await fetch("/api/assessment/decision", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ answers: payload, patientChoices }),
    });
    if (res.ok) {
      answersStore.write(null);
      timeStore.write(null);
      router.push("/report/decision/latest");
    } else {
      showToast(t.submitFailed, "error");
    }
    setSubmitting(false);
  }

  return (
    <div className="min-h-screen bg-navy-950 text-white">
      <AppHeader showUser backTo="/assessment/decision" backLabel={t.back} />
      <main className="max-w-4xl mx-auto px-6 py-8">
        <h1 className="text-2xl font-semibold mb-8 text-center">{t.title}</h1>

        <TestGuide title={t.guideTitle} items={t.guideItems} note={t.guideNote} />
        <TestProgress
          answered={Object.keys(answers).length + Object.keys(timeChoices).length}
          total={DECISION_QUESTIONS.length + TIME_PREFERENCE_PAIRS.length}
          label={t.progressLabel}
        />
        <QuestionNav
          items={[
            ...DECISION_QUESTIONS.map((q) => ({ id: q.id, label: String(q.id) })),
            ...TIME_PREFERENCE_PAIRS.map((p) => ({ id: p.id + 8, label: String(p.id + 8) })),
          ]}
          answered={new Set([
            ...Object.keys(answers).map(Number),
            ...Object.keys(timeChoices).map((id) => Number(id) + 8),
          ])}
          onSelect={(id) => {
            const el = id <= 8 ? document.getElementById(`q-${id}`) : document.getElementById(`t-${id - 8}`);
            el?.scrollIntoView({ behavior: "smooth", block: "center" });
          }}
        />

        <section className="mb-10">
          <h2 className="text-base font-semibold mb-1 text-center">{t.part1}</h2>
          <p className="text-sm text-slate-500 mb-5 text-center">{t.part1Desc}</p>
          <div className="space-y-4">
            {DECISION_QUESTIONS.map((q, i) => {
              const zhQ = DECISION_QUESTIONS_ZH[i];
              return (
                <div key={q.id} id={`q-${q.id}`} className="rounded-2xl border border-navy-800/50 bg-navy-900/70 p-5 scroll-mt-24">
                  <p className="text-base font-medium mb-3">{i + 1}. {jaMode ? DECISION_QUESTIONS_JA[i].text : zhMode ? zhQ.text : q.text}</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-4">
                    {(jaMode ? DECISION_QUESTIONS_JA[i].options : zhMode ? zhQ.options : q.options).map((opt, idx) => (
                      <button key={idx} onClick={() => setAnswer(q.id, idx)} className={"text-left px-3 py-2.5 rounded-lg border text-sm transition-colors " + (answers[q.id]?.option === idx ? "border-violet-500 bg-violet-500/10 text-white" : "border-slate-700 text-slate-400 hover:border-slate-500")}>
                        {opt}
                      </button>
                    ))}
                  </div>
                  <p className="text-xs text-slate-500 mb-2 text-center">{t.confidence}</p>
                  <div className="flex flex-wrap justify-center gap-2">
                    {CONFIDENCE_OPTIONS.map((c) => (
                      <button key={c} onClick={() => setConfidence(q.id, c)} className={"w-14 h-9 rounded-lg border text-sm font-mono transition-colors " + (answers[q.id]?.confidence === c ? "border-violet-500 bg-violet-500/15 text-violet-300" : "border-slate-700 text-slate-500 hover:border-slate-500")}>
                        {c}%
                      </button>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section className="mb-10">
          <h2 className="text-base font-semibold mb-1 text-center">{t.part2}</h2>
          <p className="text-sm text-slate-500 mb-5 text-center">{t.part2Desc}</p>
          <div className="space-y-3">
            {TIME_PREFERENCE_PAIRS.map((p, i) => {
              const zhP = TIME_PREFERENCE_PAIRS_ZH[i];
              return (
                <div key={p.id} id={`t-${p.id}`} className="mq-surface rounded-2xl p-4 scroll-mt-24">
                  <div className="grid grid-cols-2 gap-2">
                    <button onClick={() => setTimeChoice(p.id, "now")} className={"px-3 py-3 rounded-lg border text-sm transition-colors " + (timeChoices[p.id] === "now" ? "border-emerald-500 bg-emerald-500/10 text-white" : "border-slate-700 text-slate-400 hover:border-slate-500")}>
                      {jaMode ? TIME_PREFERENCE_PAIRS_JA[i].immediate : zhMode ? zhP.immediate : p.immediate}
                    </button>
                    <button onClick={() => setTimeChoice(p.id, "later")} className={"px-3 py-3 rounded-lg border text-sm transition-colors " + (timeChoices[p.id] === "later" ? "border-amber-500 bg-amber-500/10 text-white" : "border-slate-700 text-slate-400 hover:border-slate-500")}>
                      {jaMode ? TIME_PREFERENCE_PAIRS_JA[i].delayed : zhMode ? zhP.delayed : p.delayed}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <div className="sticky bottom-4 flex items-center justify-between rounded-xl mq-surface p-4">
          <button onClick={() => router.push("/assessment/decision")} className="inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-300 transition-colors"><ArrowLeft className="w-4 h-4" />{t.back}</button>
          <button onClick={handleSubmit} disabled={submitting} className="inline-flex items-center gap-1.5 px-6 py-3 rounded-lg bg-violet-500 text-white text-sm font-semibold hover:bg-violet-400 disabled:opacity-50 transition-colors">{submitting ? t.submitting : t.submit}<ArrowRight className="w-4 h-4" /></button>
        </div>
      </main>
    </div>
  );
}
