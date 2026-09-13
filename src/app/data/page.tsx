"use client";

import Link from "next/link";
import AppHeader from "@/components/app-header";
import { useState } from "react";
import { useI18n } from "@/lib/i18n";
import { Database, Download, RotateCcw, ShieldCheck, Trash2, Upload } from "lucide-react";

const zh = {
  title: "数据处理说明",
  back: "返回",
  stored: "我们保存什么",
  storedDesc: "账号信息、测评答案与得分、成长目标、课程进度、连续打卡、每周复盘、分享链接状态。",
  location: "存在哪里",
  locationDesc: "数据保存在 MindQuest 的数据库中：自行运行时是本机 SQLite 文件（dev.db），托管部署时是运营方的服务器数据库（欧美区域）。数据不会出售。",
  retention: "保留多久",
  retentionDesc: "数据一直保留，直到你导出或删除账号；删除账号会同步清除已存储的相关记录。",
  export: "如何查看",
  exportDesc: "个人档案页的「导出数据」会返回一份完整 JSON，包含我们保存的全部内容。",
  exportList: "导出文件里有什么",
  exportListDesc: "账号资料、测评答案与得分、成长目标、课程进度、连续打卡、每周复盘和分享链接状态，会按时间顺序打包成一份 JSON。",
  localFirst: "完全本地运行",
  localFirstDesc: "默认不依赖外部服务；即使没有网络，已加载的测评和历史数据也可以继续使用。",
  exportButton: "下载我的数据",
  restoreTitle: "恢复备份",
  restoreDesc: "选择之前导出的 JSON，把成长目标、课程进度、复盘、连续打卡和故事合并回当前账号。",
  restoreButton: "选择文件并恢复",
  restoring: "恢复中...",
  restoreDone: "恢复完成：目标 {goals} · 课程 {courses} · 复盘 {reviews} · 打卡 {activities} · 故事 {stories}",
  restoreError: "恢复失败，请确认文件格式。",
  flowTitle: "数据流向",
  flowDesc: "数据保存在 MindQuest 的数据库中；只有你主动操作时才会导出或删除。",
  flowLocal: "服务数据库",
  flowExport: "导出 JSON",
  flowDelete: "删除账号",
};

const en: typeof zh = {
  title: "Data Processing",
  back: "Back",
  stored: "What we store",
  storedDesc: "Account info, assessment answers and scores, growth goals, course progress, streaks, weekly reviews, and share-link status.",
  location: "Where it lives",
  locationDesc: "Everything is stored in MindQuest's own database: the local SQLite file (dev.db) when you run the app yourself, or the operator's server database (US/EU) on a hosted deployment. Data is never sold.",
  retention: "How long",
  retentionDesc: "Data is kept until you export or delete your account; deleting your account removes the stored records.",
  export: "How to inspect",
  exportDesc: "The profile page's 'Export Data' returns a complete JSON containing everything we keep.",
  exportList: "What the export includes",
  exportListDesc: "Account details, assessment answers and scores, growth goals, course progress, streaks, weekly reviews, and share-link status are packaged in chronological order as one JSON file.",
  localFirst: "Runs fully locally",
  localFirstDesc: "No external service is required by default; loaded assessments and history keep working even without a network connection.",
  exportButton: "Download My Data",
  restoreTitle: "Restore Backup",
  restoreDesc: "Choose a previously exported JSON to merge goals, course progress, reviews, streaks, and stories back into this account.",
  restoreButton: "Choose File & Restore",
  restoring: "Restoring...",
  restoreDone: "Restored: goals {goals} · courses {courses} · reviews {reviews} · activities {activities} · stories {stories}",
  restoreError: "Restore failed. Check the file format.",
  flowTitle: "Data Flow",
  flowDesc: "Data stays in MindQuest's database; you only export or delete it when you choose to.",
  flowLocal: "Service database",
  flowExport: "Export JSON",
  flowDelete: "Delete account",
};

export default function DataPage() {
  const t = useI18n(zh, en);
  const [restoreMsg, setRestoreMsg] = useState("");
  const [busy, setBusy] = useState(false);
  const items = [
    { title: t.stored, desc: t.storedDesc },
    { title: t.location, desc: t.locationDesc },
    { title: t.localFirst, desc: t.localFirstDesc },
    { title: t.retention, desc: t.retentionDesc },
    { title: t.export, desc: t.exportDesc },
    { title: t.exportList, desc: t.exportListDesc },
  ];

  async function restoreFile(file: File | undefined) {
    if (!file) return;
    setBusy(true);
    setRestoreMsg("");
    try {
      const text = await file.text();
      const res = await fetch("/api/user/restore", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: text,
      });
      const data = await res.json();
      if (res.ok && data.counts) {
        setRestoreMsg(t.restoreDone
          .replace("{goals}", String(data.counts.goals))
          .replace("{courses}", String(data.counts.courses))
          .replace("{reviews}", String(data.counts.reviews))
          .replace("{activities}", String(data.counts.activities))
          .replace("{stories}", String(data.counts.stories)));
      } else {
        setRestoreMsg(t.restoreError);
      }
    } catch {
      setRestoreMsg(t.restoreError);
    } finally {
      setBusy(false);
    }
  }
  return (
    <div className="min-h-screen bg-navy-950 text-white">
      <AppHeader showUser backTo="/" backLabel={t.back} />
      <main className="max-w-3xl mx-auto px-4 sm:px-6 py-10">
        <h1 className="text-2xl font-semibold mb-8">{t.title}</h1>
        <div className="space-y-4">
          {items.map((item) => (
            <section key={item.title} className="mq-surface rounded-2xl p-5">
              <h2 className="text-sm font-semibold mb-2">{item.title}</h2>
              <p className="text-sm text-slate-400 leading-relaxed">{item.desc}</p>
            </section>
          ))}
        </div>
        <section className="mt-6 rounded-2xl mq-surface p-5">
          <div className="flex items-center gap-2 mb-2"><ShieldCheck className="w-4 h-4 text-emerald-400" /><h2 className="text-sm font-semibold">{t.flowTitle}</h2></div>
          <p className="text-xs text-slate-400 mb-4">{t.flowDesc}</p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3"><Database className="w-4 h-4 text-indigo-400 mb-2" /><p className="text-xs font-medium">{t.flowLocal}</p><p className="text-[10px] text-slate-500 mt-1">dev.db / server</p></div>
            <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3"><Download className="w-4 h-4 text-emerald-400 mb-2" /><p className="text-xs font-medium">{t.flowExport}</p><p className="text-[10px] text-slate-500 mt-1">JSON</p></div>
            <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3"><Trash2 className="w-4 h-4 text-red-400 mb-2" /><p className="text-xs font-medium">{t.flowDelete}</p><p className="text-[10px] text-slate-500 mt-1">permanent</p></div>
          </div>
        </section>
        <div className="flex gap-4 mt-6 text-xs">
          <Link href="/privacy" className="text-slate-400 hover:text-slate-200">Privacy</Link>
          <Link href="/terms" className="text-slate-400 hover:text-slate-200">Terms</Link>
        </div>
        <div className="mt-8">
          <a href="/api/user/export" download className="mq-primary-btn px-4 py-2">{t.exportButton}</a>
        </div>
        <section className="mt-6 rounded-2xl mq-surface p-5">
          <div className="flex items-center gap-2 mb-2"><RotateCcw className="w-4 h-4 text-amber-400" /><h2 className="text-sm font-semibold">{t.restoreTitle}</h2></div>
          <p className="text-xs text-slate-400 mb-4">{t.restoreDesc}</p>
          <label className="inline-flex items-center gap-1.5 text-xs px-4 py-2 rounded-lg bg-amber-500/10 text-amber-400 border border-amber-500/20 hover:bg-amber-500/20 transition-colors cursor-pointer">
            <Upload className="w-3.5 h-3.5" />{busy ? t.restoring : t.restoreButton}
            <input type="file" accept="application/json" className="hidden" onChange={(e) => restoreFile(e.target.files?.[0])} disabled={busy} />
          </label>
          {restoreMsg && <p className="text-xs text-slate-400 mt-3 break-words">{restoreMsg}</p>}
        </section>
      </main>
    </div>
  );
}
