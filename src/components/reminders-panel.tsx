"use client";

import { useState } from "react";
import { useI18n } from "@/lib/i18n";
import { Bell, BellRing } from "lucide-react";

interface ReminderSettings {
  enabled: boolean;
  daily: boolean;
  weekly: boolean;
  course: boolean;
}

const zh = {
  title: "成长提醒",
  desc: "开启后，浏览器会在每天 20:00 提醒你完成每日 Reset、周复盘或继续课程。",
  enable: "开启提醒",
  disable: "关闭提醒",
  daily: "每日 Reset",
  weekly: "每周复盘",
  course: "继续课程",
  enabled: "提醒已开启",
  denied: "浏览器未授权通知，请在设置中允许后重试。",
};

const en: typeof zh = {
  title: "Growth Reminders",
  desc: "When enabled, the browser reminds you at 20:00 to finish your Daily Reset, weekly review, or continue a course.",
  enable: "Enable reminders",
  disable: "Disable reminders",
  daily: "Daily Reset",
  weekly: "Weekly review",
  course: "Continue course",
  enabled: "Reminders on",
  denied: "Notifications are blocked. Allow them in browser settings and try again.",
};

const ja: typeof zh = {
  title: "成長リマインダー",
  desc: "有効にすると、毎日20:00にデイリーリセット・週間レビュー・コース継続をブラウザが知らせます。",
  enable: "リマインダーを有効化",
  disable: "リマインダーを無効化",
  daily: "デイリーリセット",
  weekly: "週間レビュー",
  course: "コースを続ける",
  enabled: "リマインダー有効",
  denied: "通知がブロックされています。ブラウザ設定で許可して再試行してください。",
};

const DEFAULT_SETTINGS: ReminderSettings = { enabled: false, daily: true, weekly: true, course: true };

export default function RemindersPanel() {
  const t = useI18n(zh, en, ja);
  const [settings, setSettings] = useState<ReminderSettings>(() => {
    try {
      const raw = localStorage.getItem("mindquest-reminders");
      if (raw) return { ...DEFAULT_SETTINGS, ...JSON.parse(raw) };
    } catch {
      // Use defaults.
    }
    return DEFAULT_SETTINGS;
  });
  const [denied, setDenied] = useState(false);

  function persist(next: ReminderSettings) {
    setSettings(next);
    try {
      localStorage.setItem("mindquest-reminders", JSON.stringify(next));
    } catch {
      // Local-only.
    }
  }

  function scheduleNext() {
    const now = new Date();
    const next = new Date(now);
    next.setHours(20, 0, 0, 0);
    if (next.getTime() <= now.getTime()) next.setDate(next.getDate() + 1);
    const delay = next.getTime() - now.getTime();
    setTimeout(() => {
      if (settings.enabled && "Notification" in window && Notification.permission === "granted") {
        new Notification(t.title, { body: t.enabled });
      }
      scheduleNext();
    }, delay);
  }

  async function toggleEnabled() {
    if (settings.enabled) {
      persist({ ...settings, enabled: false });
      return;
    }
    if (!("Notification" in window)) {
      setDenied(true);
      return;
    }
    const permission = await Notification.requestPermission();
    if (permission === "granted") {
      persist({ ...settings, enabled: true });
      setDenied(false);
      scheduleNext();
    } else {
      setDenied(true);
    }
  }

  function toggle(key: keyof ReminderSettings) {
    if (key === "enabled") return;
    persist({ ...settings, [key]: !settings[key] });
  }

  const items = [
    { key: "daily" as const, label: t.daily },
    { key: "weekly" as const, label: t.weekly },
    { key: "course" as const, label: t.course },
  ];

  return (
    <div className="rounded-2xl border border-indigo-500/20 bg-gradient-to-br from-indigo-500/10 via-navy-900/80 to-navy-950/80 p-5 md:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div className="flex items-center gap-2.5">
          <span className="mq-icon-tile w-8 h-8 shrink-0"><Bell className={"w-4 h-4 " + (settings.enabled ? "text-indigo-400" : "text-slate-500")} /></span>
          <div>
            <h2 className="text-sm font-semibold">{t.title}</h2>
            <p className="text-xs text-slate-500">{t.desc}</p>
          </div>
        </div>
        <button onClick={toggleEnabled} className={"inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg border transition-colors " + (settings.enabled ? "border-indigo-500/30 text-indigo-400 hover:bg-indigo-500/10" : "bg-indigo-500 text-white hover:bg-indigo-400")}>
          <BellRing className="w-3.5 h-3.5" />
          {settings.enabled ? t.disable : t.enable}
        </button>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
        {items.map((item) => (
          <button
            key={item.key}
            onClick={() => toggle(item.key)}
            disabled={!settings.enabled}
            aria-pressed={settings[item.key]}
            className={"text-xs px-3 py-2.5 rounded-lg border text-left transition-colors disabled:opacity-50 " + (settings[item.key] ? "border-indigo-500/30 bg-indigo-500/10 text-indigo-300" : "border-white/10 bg-white/[0.03] text-slate-400 hover:border-indigo-500/40")}
          >
            {item.label}
          </button>
        ))}
      </div>
      {denied && <p className="text-[10px] text-red-400 mt-3">{t.denied}</p>}
    </div>
  );
}
