"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import AppHeader from "@/components/app-header";
import { useI18n } from "@/lib/i18n";
import {
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  Eye,
  EyeOff,
  Flag,
  History,
  RotateCcw,
  ShieldCheck,
  Star,
} from "lucide-react";

interface AdminStory {
  id: string;
  title: string;
  content: string;
  titleEn: string | null;
  contentEn: string | null;
  reported: number;
  hidden: boolean;
  featured: boolean;
  createdAt: string;
  user: { name: string; email: string } | null;
  lastEvent: { action: "hide" | "restore" | "clear"; actor: string; createdAt: string } | null;
  eventCount: number;
}

type View = "all" | "reported" | "hidden";
const PAGE_SIZE = 20;

const zh = {
  back: "返回",
  title: "故事审核",
  desc: "查看被举报与已隐藏的故事，恢复误判或隐藏不当内容。",
  all: "全部",
  reported: "被举报",
  hidden: "已隐藏",
  hide: "隐藏",
  restore: "恢复",
  clearReports: "清除举报",
  hiddenBadge: "已隐藏",
  featuredBadge: "精选",
  reports: "举报 {n} 次",
  author: "作者",
  empty: "暂无故事",
  loadError: "无法加载审核列表",
  retry: "重试",
  updated: "已更新",
  overview: "运营概览",
  prev: "上一页",
  next: "下一页",
  pageInfo: "第 {n} / {total} 页",
  audit: "审核记录 {n} 次",
  lastAction: "最近操作",
  noAudit: "暂无审核记录",
  actionHide: "隐藏",
  actionRestore: "恢复",
  actionClear: "清除举报",
  feature: "设为精选",
  unfeature: "取消精选",
};

const en: typeof zh = {
  back: "Back",
  title: "Story Moderation",
  desc: "Review reported and hidden stories. Restore false positives or hide inappropriate content.",
  all: "All",
  reported: "Reported",
  hidden: "Hidden",
  hide: "Hide",
  restore: "Restore",
  clearReports: "Clear reports",
  hiddenBadge: "Hidden",
  featuredBadge: "Featured",
  reports: "Reported {n} times",
  author: "Author",
  empty: "No stories yet",
  loadError: "Unable to load the moderation list",
  retry: "Retry",
  updated: "Updated",
  overview: "Operations Overview",
  prev: "Prev",
  next: "Next",
  pageInfo: "Page {n} of {total}",
  audit: "Audit trail · {n} actions",
  lastAction: "Last action",
  noAudit: "No moderation actions yet",
  actionHide: "Hide",
  actionRestore: "Restore",
  actionClear: "Clear reports",
  feature: "Feature",
  unfeature: "Unfeature",
};

const ja: typeof zh = {
  back: "戻る",
  title: "ストーリー審査",
  desc: "報告されたストーリーと非表示のストーリーを確認し、誤判定を復元または不適切な内容を非表示にします。",
  all: "すべて",
  reported: "報告あり",
  hidden: "非表示",
  hide: "非表示",
  restore: "復元",
  clearReports: "報告を解除",
  hiddenBadge: "非表示",
  featuredBadge: "特集",
  reports: "報告 {n} 回",
  author: "投稿者",
  empty: "ストーリーはまだありません",
  loadError: "審査リストを読み込めませんでした",
  retry: "再試行",
  updated: "更新しました",
  overview: "運営概要",
  prev: "前へ",
  next: "次へ",
  pageInfo: "{n} / {total} ページ",
  audit: "監査記録 {n} 件",
  lastAction: "最終操作",
  noAudit: "モデレーション記録はまだありません",
  actionHide: "非表示",
  actionRestore: "復元",
  actionClear: "報告を解除",
  feature: "特集にする",
  unfeature: "特集を外す",
};

function Skeleton({ backLabel = zh.back }: { backLabel?: string }) {
  return (
    <div className="min-h-screen bg-navy-950 text-white">
      <AppHeader showUser backTo="/growth" backLabel={backLabel} />
      <main className="max-w-5xl mx-auto px-6 py-8">
        <div className="animate-pulse space-y-4">
          <div className="h-8 w-48 bg-navy-850/60 rounded-lg" />
          <div className="h-4 w-96 bg-navy-850/60 rounded-lg" />
          <div className="h-12 bg-navy-850/60 rounded-xl" />
          <div className="h-40 bg-navy-850/60 rounded-xl" />
          <div className="h-40 bg-navy-850/60 rounded-xl" />
        </div>
      </main>
    </div>
  );
}

export default function AdminStoriesPage() {
  const t = useI18n(zh, en, ja);
  const zhMode = t === zh;
  const [stories, setStories] = useState<AdminStory[]>([]);
  const [view, setView] = useState<View>("all");
  const [page, setPage] = useState(0);
  const [total, setTotal] = useState(0);
  const [counts, setCounts] = useState<Record<View, number>>({ all: 0, reported: 0, hidden: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [msg, setMsg] = useState("");

  const load = useCallback((nextView: View, nextPage: number) => {
    fetch(`/api/admin/stories?view=${nextView}&limit=${PAGE_SIZE}&offset=${nextPage * PAGE_SIZE}`)
      .then((r) => {
        if (!r.ok) throw new Error(String(r.status));
        return r.json();
      })
      .then((data) => {
        setStories(data.stories || []);
        setTotal(data.total || 0);
        setCounts(data.counts || { all: 0, reported: 0, hidden: 0 });
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
        setError(true);
      });
  }, []);

  useEffect(() => {
    load(view, page);
  }, [view, page, load]);

  async function act(id: string, action: "hide" | "restore" | "clear" | "feature" | "unfeature") {
    const res = await fetch("/api/admin/stories", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, action }),
    });
    if (!res.ok) return;
    setLoading(true);
    if (stories.length === 1 && page > 0) {
      setPage((p) => p - 1);
    } else {
      load(view, page);
    }
    setMsg(t.updated);
  }

  if (loading) return <Skeleton backLabel={t.back} />;

  if (error) {
    return (
      <div className="min-h-screen bg-navy-950 text-white">
        <AppHeader showUser backTo="/growth" backLabel={t.back} />
        <div className="flex items-center justify-center" style={{ minHeight: "calc(100vh - 56px)" }}>
          <div className="text-center">
            <p className="text-slate-400 mb-4">{t.loadError}</p>
            <button onClick={() => { setLoading(true); setError(false); load(view, page); }} className="px-4 py-2 rounded-lg bg-indigo-500 text-white text-sm font-semibold hover:bg-indigo-400 transition-colors">{t.retry}</button>
          </div>
        </div>
      </div>
    );
  }

  const filters: { key: View; label: string }[] = [
    { key: "all", label: t.all },
    { key: "reported", label: t.reported },
    { key: "hidden", label: t.hidden },
  ];
  const pageCount = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const actionLabel = (action: "hide" | "restore" | "clear" | "feature" | "unfeature") =>
    action === "hide" ? t.actionHide :
    action === "restore" ? t.actionRestore :
    action === "feature" ? t.feature :
    action === "unfeature" ? t.unfeature : t.actionClear;

  function pageNumbers(current: number, count: number): (number | "...")[] {
    if (count <= 7) return Array.from({ length: count }, (_, i) => i);
    const wanted = [0, count - 1, current - 1, current, current + 1].filter((n) => n >= 0 && n < count);
    const sorted = [...new Set(wanted)].sort((a, b) => a - b);
    const out: (number | "...")[] = [];
    sorted.forEach((n, i) => {
      if (i > 0 && n - sorted[i - 1] > 1) out.push("...");
      out.push(n);
    });
    return out;
  }

  return (
    <div className="min-h-screen bg-navy-950 text-white">
      <AppHeader showUser backTo="/growth" backLabel={t.back} />
      <main className="max-w-5xl mx-auto px-6 py-8 animate-fade-in">
        <div className="flex items-center gap-2 mb-2">
          <div className="w-8 h-8 rounded-lg bg-amber-500/15 text-amber-400 flex items-center justify-center"><ShieldCheck className="w-4 h-4" /></div>
          <h1 className="text-2xl font-semibold tracking-tight">{t.title}</h1>
        </div>
        <p className="text-sm text-slate-400 mb-8">{t.desc}</p>

        <Link href="/admin" className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 hover:bg-cyan-500/20 transition-colors mb-6">
          {t.overview}
        </Link>

        <div className="inline-flex gap-1 p-1 rounded-xl border border-navy-800/50 bg-navy-900/70 mb-6">
          {filters.map((f) => (
            <button
              key={f.key}
              onClick={() => { setLoading(true); setError(false); setMsg(""); setPage(0); setView(f.key); }}
              className={
                "text-xs px-3 py-1.5 rounded-lg font-medium transition-colors " +
                (view === f.key ? "bg-amber-500/15 text-amber-400 border border-amber-500/25" : "text-slate-400 border border-transparent hover:text-slate-200")
              }
            >
              {f.label}
              <span className={"ml-1.5 text-[10px] " + (view === f.key ? "text-amber-400/80" : "text-slate-600")}>{counts[f.key]}</span>
            </button>
          ))}
        </div>

        <div className="space-y-4">
          {stories.length === 0 ? (
            <div className="rounded-xl border border-dashed border-navy-700/60 bg-navy-900/40 p-8 text-center">
              <p className="text-xs text-slate-500">{t.empty}</p>
            </div>
          ) : stories.map((s) => (
            <article key={s.id} className="bg-navy-900/80 border border-navy-800/50 rounded-xl p-5">
              <div className="flex flex-wrap items-start justify-between gap-3 mb-2">
                <h2 className="text-sm font-semibold">{zhMode ? s.title : (s.titleEn || s.title)}</h2>
                <div className="flex flex-wrap items-center gap-1.5">
                  {s.hidden && <span className="text-[10px] px-2 py-0.5 rounded-full bg-slate-700/60 text-slate-300 border border-slate-600 whitespace-nowrap">{t.hiddenBadge}</span>}
                  {s.featured && <span className="text-[10px] px-2 py-0.5 rounded-full bg-violet-500/10 text-violet-400 border border-violet-500/20 whitespace-nowrap">{t.featuredBadge}</span>}
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-red-500/10 text-red-400 border border-red-500/20 whitespace-nowrap">{t.reports.replace("{n}", String(s.reported))}</span>
                </div>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed mb-3">{zhMode ? s.content : (s.contentEn || s.content)}</p>
              <div className="flex flex-wrap items-center gap-2 text-[10px] text-slate-500 mb-4">
                <span className="inline-flex items-center gap-1"><Flag className="w-3 h-3" />{t.author}: {s.user ? `${s.user.name} (${s.user.email})` : "Anonymous"}</span>
                <span>·</span>
                <span>{new Date(s.createdAt).toLocaleDateString(zhMode ? "zh-CN" : "en-US")}</span>
                {s.eventCount > 0 && s.lastEvent && (
                  <span className="inline-flex items-center gap-1">
                    <History className="w-3 h-3" />
                    {t.audit.replace("{n}", String(s.eventCount))} · {actionLabel(s.lastEvent.action)} · {s.lastEvent.actor} · {new Date(s.lastEvent.createdAt).toLocaleString(zhMode ? "zh-CN" : "en-US")}
                  </span>
                )}
                {s.eventCount > 0 && !s.lastEvent && (
                  <span className="inline-flex items-center gap-1"><History className="w-3 h-3" />{t.noAudit}</span>
                )}
              </div>
              <div className="flex flex-wrap gap-2">
                {!s.hidden ? (
                  <button onClick={() => act(s.id, "hide")} className="inline-flex items-center gap-1.5 text-[10px] px-3 py-1.5 rounded-lg bg-red-500/10 text-red-400 border border-red-500/20 hover:bg-red-500/20 transition-colors">
                    <EyeOff className="w-3 h-3" />{t.hide}
                  </button>
                ) : (
                  <button onClick={() => act(s.id, "restore")} className="inline-flex items-center gap-1.5 text-[10px] px-3 py-1.5 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 hover:bg-emerald-500/20 transition-colors">
                    <Eye className="w-3 h-3" />{t.restore}
                  </button>
                )}
                {s.reported > 0 && (
                  <button onClick={() => act(s.id, "clear")} className="inline-flex items-center gap-1.5 text-[10px] px-3 py-1.5 rounded-lg bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 hover:bg-cyan-500/20 transition-colors">
                    <RotateCcw className="w-3 h-3" />{t.clearReports}
                  </button>
                )}
                <button onClick={() => act(s.id, s.featured ? "unfeature" : "feature")} className="inline-flex items-center gap-1.5 text-[10px] px-3 py-1.5 rounded-lg bg-violet-500/10 text-violet-400 border border-violet-500/20 hover:bg-violet-500/20 transition-colors">
                  <Star className="w-3 h-3" />{s.featured ? t.unfeature : t.feature}
                </button>
              </div>
            </article>
          ))}
        </div>

        {pageCount > 1 && (
          <nav className="mt-6 flex flex-wrap items-center justify-center gap-1.5" aria-label={t.pageInfo.replace("{n}", String(page + 1)).replace("{total}", String(pageCount))}>
            <button
              onClick={() => { setLoading(true); setError(false); setPage(Math.max(0, page - 1)); }}
              disabled={page === 0}
              className="inline-flex items-center gap-1 text-xs px-3 py-1.5 rounded-lg border border-white/10 text-slate-300 hover:bg-white/5 disabled:opacity-40 disabled:hover:bg-transparent transition-colors"
            >
              <ChevronLeft className="w-3.5 h-3.5" />{t.prev}
            </button>
            {pageNumbers(page, pageCount).map((p, i) =>
              p === "..." ? (
                <span key={"gap" + i} className="px-1 text-xs text-slate-600">…</span>
              ) : (
                <button
                  key={p}
                  onClick={() => { setLoading(true); setError(false); setPage(p); }}
                  aria-current={p === page ? "page" : undefined}
                  className={
                    "w-8 h-8 text-xs rounded-lg border transition-colors " +
                    (p === page ? "bg-amber-500/15 text-amber-400 border-amber-500/25" : "border-white/10 text-slate-400 hover:bg-white/5")
                  }
                >
                  {p + 1}
                </button>
              )
            )}
            <button
              onClick={() => { setLoading(true); setError(false); setPage(Math.min(pageCount - 1, page + 1)); }}
              disabled={page >= pageCount - 1}
              className="inline-flex items-center gap-1 text-xs px-3 py-1.5 rounded-lg border border-white/10 text-slate-300 hover:bg-white/5 disabled:opacity-40 disabled:hover:bg-transparent transition-colors"
            >
              {t.next}<ChevronRight className="w-3.5 h-3.5" />
            </button>
          </nav>
        )}

        {msg && <p className="text-[10px] text-emerald-400 mt-4 flex items-center gap-1"><CheckCircle2 className="w-3 h-3" />{msg}</p>}
      </main>
    </div>
  );
}
