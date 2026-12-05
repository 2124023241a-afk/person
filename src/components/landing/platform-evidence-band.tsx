"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useI18n } from "@/lib/i18n";
import type { ValidationItem } from "@/lib/validation";
import { ArrowRight, Database, Repeat, ShieldCheck, Users } from "lucide-react";

const zh = {
  title: "不是又一个测评网站",
  desc: "每个模块的样本、审核状态、重测配对和常模贡献者都公开可查，数字随真实使用持续增长。",
  samples: "累计样本",
  reviewed: "已审阅模块",
  retest: "重测配对",
  contributors: "常模贡献者",
  link: "查看完整平台证据",
};

const en: typeof zh = {
  title: "Not another assessment website",
  desc: "Every module's samples, review status, retest pairs, and norm contributors are public and grow with real usage.",
  samples: "Total samples",
  reviewed: "Reviewed modules",
  retest: "Retest pairs",
  contributors: "Norm contributors",
  link: "View full platform evidence",
};

const ja: typeof zh = {
  title: "ただの評価サイトではない",
  desc: "各モジュールのサンプル、レビュー状況、再テストペア、常模貢献者を公開し、実際の利用とともに増え続けます。",
  samples: "累計サンプル",
  reviewed: "レビュー済み",
  retest: "再テストペア",
  contributors: "常模貢献者",
  link: "プラットフォームのエビデンスを見る",
};

export default function PlatformEvidenceBand() {
  const t = useI18n(zh, en, ja);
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

  return (
    <section className="bg-[var(--mq-bg)]">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-[var(--mq-border)] pb-6">
          <div>
            <h2 className="mq-display text-3xl leading-tight">{t.title}</h2>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-[var(--mq-muted)]">{t.desc}</p>
          </div>
          <Link href="/evidence" className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--mq-primary)] hover:underline">
            {t.link}<ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
        <div className="grid grid-cols-2 border-y border-[var(--mq-border)] sm:grid-cols-4">
          {[
            { label: t.samples, value: totalSamples, icon: <Database className="h-4 w-4" /> },
            { label: t.reviewed, value: reviewed, icon: <ShieldCheck className="h-4 w-4" /> },
            { label: t.retest, value: retestPairs, icon: <Repeat className="h-4 w-4" /> },
            { label: t.contributors, value: contributors, icon: <Users className="h-4 w-4" /> },
          ].map((stat) => (
            <div key={stat.label} className="border-b border-[var(--mq-border)] px-1 py-5 last:border-b-0 sm:border-b-0 sm:border-r sm:px-5 sm:last:border-r-0">
              <span className="text-[var(--mq-muted)]">{stat.icon}</span>
              <p className="mq-numeral mt-3 text-2xl font-semibold text-[var(--mq-text)]">{stat.value}</p>
              <p className="mt-1 text-xs text-[var(--mq-muted)]">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
