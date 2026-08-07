"use client";

import { useEffect, useState } from "react";
import { Check, Copy, Gift } from "lucide-react";
import { useI18n } from "@/lib/i18n";

const zh = {
  title: "邀请朋友",
  desc: "分享你的专属链接，朋友注册后双方各得 7 天 Pro 试用。",
  copy: "复制链接",
  copied: "已复制",
  count: "已邀请 {n} 人",
};

const en: typeof zh = {
  title: "Invite Friends",
  desc: "Share your invite link. When a friend joins, you both get a 7-day Pro trial.",
  copy: "Copy link",
  copied: "Copied",
  count: "{n} friends invited",
};

const ja: typeof zh = {
  title: "友達を招待",
  desc: "招待リンクを共有しましょう。友達が登録すると、両方に7日間のProトライアルが付与されます。",
  copy: "リンクをコピー",
  copied: "コピーしました",
  count: "{n}人の友達を招待済み",
};

interface InviteInfo {
  code: string;
  count: number;
  url: string;
}

export default function InviteRow() {
  const t = useI18n(zh, en, ja);
  const [invite, setInvite] = useState<InviteInfo | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    let alive = true;
    fetch("/api/growth/invite")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (alive && data?.url) setInvite(data);
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, []);

  async function copy() {
    if (!invite) return;
    try {
      await navigator.clipboard.writeText(window.location.origin + invite.url);
    } catch {
      // Clipboard can be blocked in embedded browsers; keep the button usable.
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  }

  if (!invite) return null;

  return (
    <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-violet-500/20 bg-violet-500/5 px-4 py-3.5 no-print">
      <div className="flex items-center gap-3 min-w-0">
        <div className="w-8 h-8 rounded-lg bg-violet-500/10 text-violet-400 flex items-center justify-center shrink-0">
          <Gift className="w-4 h-4" />
        </div>
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <p className="text-xs font-semibold">{t.title}</p>
            <span className="text-[10px] px-2 py-0.5 rounded-full bg-violet-500/10 text-violet-400 border border-violet-500/20 whitespace-nowrap">
              {t.count.replace("{n}", String(invite.count))}
            </span>
          </div>
          <p className="text-[11px] text-slate-500 mt-0.5 leading-relaxed">{t.desc}</p>
        </div>
      </div>
      <button
        onClick={copy}
        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-violet-500 text-white text-xs font-semibold hover:bg-violet-400 transition-colors shrink-0"
      >
        {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
        <span role="status" aria-live="polite">{copied ? t.copied : t.copy}</span>
      </button>
    </div>
  );
}
