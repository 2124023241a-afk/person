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
    <section className="border-y border-navy-800/60 bg-navy-900/40">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold mb-2">{t.title}</h2>
            <p className="text-sm text-slate-400 max-w-2xl">{t.desc}</p>
          </div>
          <Link href="/evidence" className="inline-flex items-center gap-1.5 text-xs text-indigo-400 hover:text-indigo-300 transition-colors">
            {t.link}<ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { label: t.samples, value: totalSamples, icon: <Database className="w-4 h-4" />, accent: "text-cyan-400 bg-cyan-500/10" },
            { label: t.reviewed, value: reviewed, icon: <ShieldCheck className="w-4 h-4" />, accent: "text-emerald-400 bg-emerald-500/10" },
            { label: t.retest, value: retestPairs, icon: <Repeat className="w-4 h-4" />, accent: "text-violet-400 bg-violet-500/10" },
            { label: t.contributors, value: contributors, icon: <Users className="w-4 h-4" />, accent: "text-pink-400 bg-pink-500/10" },
          ].map((stat) => (
            <div key={stat.label} className="mq-surface rounded-xl p-4">
              <div className={"w-8 h-8 rounded-lg flex items-center justify-center mb-3 " + stat.accent}>{stat.icon}</div>
              <p className="text-xl font-semibold mq-numeral">{stat.value}</p>
              <p className="text-[10px] text-slate-500 mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
