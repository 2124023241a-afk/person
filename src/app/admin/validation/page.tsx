"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import AppHeader from "@/components/app-header";
import { useI18n } from "@/lib/i18n";
import type { ValidationItem } from "@/lib/validation";
import type { ValidationStatus } from "@/lib/db/validation";
import { ArrowLeft, FlaskConical, Save } from "lucide-react";

const zh = {
  back: "返回",
  title: "测评验证",
  desc: "记录每项测评的样本量、信度、专家审核状态与说明，并在方法论页面向用户公开。",
  overview: "运营概览",
  assessment: "测评",
  samples: "样本量",
  target: "目标",
  status: "状态",
  reliability: "信度",
  retest: "重测信度",
  pairs: "配对",
  composition: "样本构成",
  enterprise: "企业报告",
  reviewer: "审核人",
  notes: "说明",
  save: "保存",
  saved: "已保存",
  draft: "草稿",
  needsData: "待积累数据",
  reviewed: "已审核",
  expertReviewed: "专家已审",
  loadError: "无法加载验证数据",
  retry: "重试",
};

const en: typeof zh = {
  back: "Back",
  title: "Assessment Validation",
  desc: "Track sample size, reliability, expert review status, and notes for every assessment. Status is shown publicly on the methodology page.",
  overview: "Operations Overview",
  assessment: "Assessment",
  samples: "Samples",
  target: "Target",
  status: "Status",
  reliability: "Reliability",
  retest: "Retest",
  pairs: "Pairs",
  composition: "Composition",
  enterprise: "Enterprise",
  reviewer: "Reviewer",
  notes: "Notes",
  save: "Save",
  saved: "Saved",
  draft: "Draft",
  needsData: "Needs data",
  reviewed: "Reviewed",
  expertReviewed: "Expert reviewed",
  loadError: "Unable to load validation data",
  retry: "Retry",
};

const ja: typeof zh = {
  back: "戻る",
  title: "評価の検証",
  desc: "各評価のサンプル数・信頼性・専門家レビューの状態を記録し、方法論ページで公開します。",
  overview: "運用概要",
  assessment: "評価",
  samples: "サンプル",
  target: "目標",
  status: "状態",
  reliability: "信頼性",
  retest: "再テスト",
  pairs: "ペア",
  composition: "サンプル構成",
  enterprise: "企業向け",
  reviewer: "レビュアー",
  notes: "メモ",
  save: "保存",
  saved: "保存済み",
  draft: "下書き",
  needsData: "データ待ち",
  reviewed: "レビュー済み",
  expertReviewed: "専門家レビュー済み",
  loadError: "検証データを読み込めませんでした",
  retry: "再試行",
};

const statusLabels: Record<ValidationStatus, string> = {
  draft: "Draft",
  needs_data: "Needs data",
  reviewed: "Reviewed",
  expert_reviewed: "Expert reviewed",
};

export default function AdminValidationPage() {
  const t = useI18n(zh, en, ja);
  const [items, setItems] = useState<ValidationItem[]>([]);
  const [drafts, setDrafts] = useState<Record<string, { status: ValidationStatus; reliability: string; retestReliability: string; retestPairs: string; sampleComposition: string; enterpriseReady: boolean; reviewer: string; notes: string }>>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [savedKey, setSavedKey] = useState("");

  function load() {
    fetch("/api/admin/validation")
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((data) => {
        const list = data.items || [];
        setItems(list);
        const next: Record<string, { status: ValidationStatus; reliability: string; retestReliability: string; retestPairs: string; sampleComposition: string; enterpriseReady: boolean; reviewer: string; notes: string }> = {};
        for (const item of list) {
          next[item.key] = {
            status: item.status,
            reliability: item.reliability != null ? String(item.reliability) : "",
            retestReliability: item.retest?.reliability != null ? String(item.retest.reliability) : "",
            retestPairs: item.retest?.pairs != null ? String(item.retest.pairs) : "",
            sampleComposition: item.review?.sampleComposition || "",
            enterpriseReady: item.enterpriseReady,
            reviewer: item.review?.reviewer || "",
            notes: item.review?.notes || "",
          };
        }
        setDrafts(next);
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
        setError(true);
      });
  }

  useEffect(() => {
    load();
  }, []);

  async function save(item: ValidationItem) {
    const draft = drafts[item.key];
    const res = await fetch("/api/admin/validation", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        assessmentKey: item.key,
        status: draft.status,
        reliability: draft.reliability ? Number(draft.reliability) : null,
        retestReliability: draft.retestReliability ? Number(draft.retestReliability) : null,
        retestPairs: draft.retestPairs ? Number(draft.retestPairs) : null,
        sampleComposition: draft.sampleComposition,
        enterpriseReady: draft.enterpriseReady,
        reviewer: draft.reviewer,
        notes: draft.notes,
      }),
    });
    if (!res.ok) return;
    setSavedKey(item.key);
    window.setTimeout(() => setSavedKey(""), 1800);
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-navy-950 text-white">
        <AppHeader showUser backTo="/admin" backLabel={t.back} />
        <main className="max-w-6xl mx-auto px-6 py-8">
          <div className="animate-pulse space-y-4">
            <div className="h-8 w-56 bg-navy-850/60 rounded-lg" />
            <div className="h-64 bg-navy-850/60 rounded-xl" />
          </div>
        </main>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-navy-950 text-white">
        <AppHeader showUser backTo="/admin" backLabel={t.back} />
        <div className="flex items-center justify-center" style={{ minHeight: "calc(100vh - 56px)" }}>
          <div className="text-center">
            <p className="text-slate-400 mb-4">{t.loadError}</p>
            <button onClick={() => { setLoading(true); setError(false); load(); }} className="mq-primary-btn px-4 py-2">{t.retry}</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-navy-950 text-white">
      <AppHeader showUser backTo="/admin" backLabel={t.back} />
      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8 animate-fade-in">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-violet-500/15 text-violet-400 flex items-center justify-center"><FlaskConical className="w-4 h-4" /></div>
            <div>
              <h1 className="text-2xl font-semibold tracking-tight">{t.title}</h1>
              <p className="text-sm text-slate-400">{t.desc}</p>
            </div>
          </div>
          <Link href="/admin" className="mq-ghost-btn px-3 py-1.5 flex items-center gap-1.5"><ArrowLeft className="w-3.5 h-3.5" />{t.overview}</Link>
        </div>

        <div className="mq-surface rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-white/10 text-slate-500">
                  <th className="px-5 py-3 font-medium">{t.assessment}</th>
                  <th className="px-5 py-3 font-medium">{t.samples}</th>
                  <th className="px-5 py-3 font-medium">{t.status}</th>
                  <th className="px-5 py-3 font-medium">{t.reliability}</th>
                  <th className="px-5 py-3 font-medium">{t.retest}</th>
                  <th className="px-5 py-3 font-medium">{t.enterprise}</th>
                  <th className="px-5 py-3 font-medium">{t.reviewer}</th>
                  <th className="px-5 py-3 font-medium min-w-[220px]">{t.notes}</th>
                  <th className="px-5 py-3 font-medium"></th>
                </tr>
              </thead>
              <tbody>
                {items.map((item) => {
                  const draft = drafts[item.key];
                  if (!draft) return null;
                  return (
                    <tr key={item.key} className="border-b border-white/5 last:border-0 align-top">
                      <td className="px-5 py-3">
                        <p className="text-slate-200 font-medium">{item.nameEn}</p>
                        <p className="text-[10px] text-slate-500">{item.nameZh}</p>
                      </td>
                      <td className="px-5 py-3">
                        <p className="mq-numeral text-slate-200">{item.sampleSize}<span className="text-slate-600">/{item.sampleTarget}</span></p>
                      </td>
                      <td className="px-5 py-3">
                        <select
                          value={draft.status}
                          onChange={(e) => setDrafts((prev) => ({ ...prev, [item.key]: { ...draft, status: e.target.value as ValidationStatus } }))}
                          className="mq-input text-xs"
                        >
                          {Object.entries(statusLabels).map(([value, label]) => (
                            <option key={value} value={value}>{label}</option>
                          ))}
                        </select>
                      </td>
                      <td className="px-5 py-3">
                        <input
                          value={draft.reliability}
                          onChange={(e) => setDrafts((prev) => ({ ...prev, [item.key]: { ...draft, reliability: e.target.value } }))}
                          placeholder="0.70"
                          className="mq-input w-20 text-xs"
                        />
                      </td>
                      <td className="px-5 py-3">
                        <p className="text-[10px] text-slate-500 mb-1">{item.retest ? `${t.pairs} ${item.retest.pairs} · r ${item.retest.reliability ?? "—"}` : `${t.pairs} 0`}</p>
                        <div className="flex gap-1.5">
                          <input
                            value={draft.retestReliability}
                            onChange={(e) => setDrafts((prev) => ({ ...prev, [item.key]: { ...draft, retestReliability: e.target.value } }))}
                            placeholder="r"
                            className="mq-input w-16 text-xs"
                          />
                          <input
                            value={draft.retestPairs}
                            onChange={(e) => setDrafts((prev) => ({ ...prev, [item.key]: { ...draft, retestPairs: e.target.value } }))}
                            placeholder={t.pairs}
                            className="mq-input w-20 text-xs"
                          />
                        </div>
                      </td>
                      <td className="px-5 py-3">
                        <input
                          type="checkbox"
                          checked={draft.enterpriseReady}
                          onChange={(e) => setDrafts((prev) => ({ ...prev, [item.key]: { ...draft, enterpriseReady: e.target.checked } }))}
                          className="w-4 h-4 accent-teal-500"
                        />
                      </td>
                      <td className="px-5 py-3">
                        <input
                          value={draft.reviewer}
                          onChange={(e) => setDrafts((prev) => ({ ...prev, [item.key]: { ...draft, reviewer: e.target.value } }))}
                          className="mq-input w-32 text-xs"
                        />
                      </td>
                      <td className="px-5 py-3">
                        <input
                          value={draft.sampleComposition}
                          onChange={(e) => setDrafts((prev) => ({ ...prev, [item.key]: { ...draft, sampleComposition: e.target.value } }))}
                          placeholder={t.composition}
                          className="mq-input w-full text-xs mb-1.5"
                        />
                        <textarea
                          value={draft.notes}
                          onChange={(e) => setDrafts((prev) => ({ ...prev, [item.key]: { ...draft, notes: e.target.value } }))}
                          rows={2}
                          className="mq-input w-full text-xs resize-none"
                        />
                      </td>
                      <td className="px-5 py-3">
                        <button onClick={() => save(item)} className="mq-ghost-btn px-3 py-1.5 flex items-center gap-1.5 text-xs shrink-0">
                          <Save className="w-3.5 h-3.5" />{savedKey === item.key ? t.saved : t.save}
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}
