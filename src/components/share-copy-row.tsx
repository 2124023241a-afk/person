"use client";

import { useEffect, useState } from "react";
import { useLang } from "@/lib/i18n";
import { buildShareCopy } from "@/lib/share-copy";
import { Check, Copy, MessageSquare } from "lucide-react";

type LangText = { zh: string; en: string; ja: string };

interface ShareCopyRowProps {
  headline: LangText;
  detail: LangText;
  hashtags: LangText;
}

const inviteIntro: LangText = {
  zh: "你也来测一测，看看我们会不会“撞答案”：",
  en: "Take it yourself and see if we match: ",
  ja: "あなたも試して、答えが合うか見てみて：",
};

const labels: Record<"zh" | "en" | "ja", { title: string; desc: string; copy: string; copied: string }> = {
  zh: { title: "复制讨论文案", desc: "把结果和一句问题发到群里，看看朋友怎么猜你。", copy: "复制文案", copied: "已复制" },
  en: { title: "Copy share text", desc: "Post your result with one question and see how friends guess you.", copy: "Copy text", copied: "Copied" },
  ja: { title: "シェア文をコピー", desc: "結果と質問を送って、友達の反応を見てみましょう。", copy: "コピー", copied: "コピーしました" },
};

export default function ShareCopyRow({ headline, detail, hashtags }: ShareCopyRowProps) {
  const { lang } = useLang();
  const [inviteUrl, setInviteUrl] = useState("");
  const [copied, setCopied] = useState(false);
  const t = labels[lang] || labels.en;

  useEffect(() => {
    let alive = true;
    fetch("/api/growth/invite")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (alive && data?.url && typeof window !== "undefined") {
          setInviteUrl(window.location.origin + data.url);
        }
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, []);

  const text = buildShareCopy(
    {
      headline: headline[lang] || headline.en,
      detail: detail[lang] || detail.en,
      inviteIntro: inviteIntro[lang] || inviteIntro.en,
      hashtags: hashtags[lang] || hashtags.en,
    },
    inviteUrl
  );

  async function copy() {
    if (!inviteUrl) return;
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Clipboard can be blocked in embedded browsers; keep the button usable.
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  }

  return (
    <div className="mt-4 rounded-xl border border-cyan-500/20 bg-cyan-500/5 px-4 py-3.5 no-print">
      <div className="flex items-center gap-2 mb-2">
        <MessageSquare className="w-4 h-4 text-cyan-400" />
        <p className="text-xs font-semibold">{t.title}</p>
        <button
          onClick={copy}
          disabled={!inviteUrl}
          className="ml-auto inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-cyan-500 text-white text-[10px] font-semibold hover:bg-cyan-400 disabled:opacity-40 transition-colors"
        >
          {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
          <span role="status" aria-live="polite">{copied ? t.copied : t.copy}</span>
        </button>
      </div>
      <p className="text-[10px] text-slate-500 mb-2">{t.desc}</p>
      <p className="whitespace-pre-wrap break-words text-[10px] leading-relaxed text-slate-400 border border-white/5 bg-navy-950/60 rounded-lg p-3">
        {text || "..."}
      </p>
    </div>
  );
}
