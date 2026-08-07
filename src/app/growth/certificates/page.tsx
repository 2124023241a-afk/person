"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import AppHeader from "@/components/app-header";
import { useI18n, useLang } from "@/lib/i18n";
import { COURSE_LIBRARY } from "@/lib/courses";
import { COURSE_TITLE_JA } from "@/lib/courses-ja";
import { Award, ArrowRight } from "lucide-react";
import InviteRow from "@/components/invite-row";

const zh = {
  back: "返回",
  title: "课程证书",
  desc: "完成全部课时后，课程会自动出现在这里。",
  empty: "还没有完成任何课程。",
  openGrowth: "去学习",
  completed: "完成于 {d}",
  view: "查看证书",
};

const en: typeof zh = {
  back: "Back",
  title: "Course Certificates",
  desc: "Courses you finish appear here automatically.",
  empty: "No completed courses yet.",
  openGrowth: "Go to Growth",
  completed: "Completed {d}",
  view: "View Certificate",
};

const ja: typeof zh = {
  back: "戻る",
  title: "コース修了証",
  desc: "全レッスンを完了すると、ここにコースが表示されます。",
  empty: "まだ完了したコースがありません。",
  openGrowth: "成長ページへ",
  completed: "完了日 {d}",
  view: "修了証を見る",
};

export default function CertificatesPage() {
  const t = useI18n(zh, en, ja);
  const { lang } = useLang();
  const zhMode = lang === "zh";
  const [done, setDone] = useState<Array<{ courseId: string; completedAt: string }>>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/growth/progress")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        setDone((data?.progress || []).filter((p: { status: string }) => p.status === "done"));
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const rows = done
    .map((item) => ({
      ...item,
      course: COURSE_LIBRARY.find((c) => c.id === item.courseId),
    }))
    .filter((row) => row.course)
    .sort((a, b) => b.completedAt.localeCompare(a.completedAt));

  return (
    <div className="min-h-screen bg-navy-950 text-white">
      <AppHeader showUser backTo="/growth" backLabel={t.back} />
      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-8 animate-fade-in">
        <div className="flex items-center gap-2 mb-2">
          <div className="w-8 h-8 rounded-lg bg-amber-500/15 text-amber-400 flex items-center justify-center"><Award className="w-4 h-4" /></div>
          <h1 className="text-2xl font-semibold tracking-tight">{t.title}</h1>
        </div>
        <p className="text-sm text-slate-400 mb-8">{t.desc}</p>
        <InviteRow />

        {loading ? (
          <div className="animate-pulse space-y-4"><div className="h-28 mq-skeleton rounded-xl" /><div className="h-28 mq-skeleton rounded-xl" /></div>
        ) : rows.length === 0 ? (
          <div className="rounded-xl border border-dashed border-navy-700/60 bg-navy-900/40 p-8 text-center">
            <p className="text-xs text-slate-500 mb-4">{t.empty}</p>
            <Link href="/growth" className="mq-primary-btn px-4 py-2">{t.openGrowth}<ArrowRight className="w-3.5 h-3.5" /></Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {rows.map((row) => (
              <article key={row.courseId} className="mq-surface rounded-2xl p-5">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/15 text-amber-400 flex items-center justify-center"><Award className="w-5 h-5" /></div>
                  <div className="min-w-0">
                    <h2 className="text-sm font-semibold truncate">{lang === "ja" ? (COURSE_TITLE_JA[row.course!.id] || row.course!.titleEn) : zhMode ? row.course!.titleZh : row.course!.titleEn}</h2>
                    <p className="text-[10px] text-slate-500 mt-0.5">{t.completed.replace("{d}", new Date(row.completedAt).toLocaleDateString(zhMode ? "zh-CN" : "en-US"))}</p>
                  </div>
                </div>
                <Link href={`/growth/courses/${row.courseId}`} className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg bg-amber-500/10 text-amber-400 border border-amber-500/20 hover:bg-amber-500/20 transition-colors">
                  {t.view}<ArrowRight className="w-3 h-3" />
                </Link>
              </article>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
