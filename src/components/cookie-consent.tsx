"use client";

import Link from "next/link";
import { useStorageValue } from "@/lib/local-storage";
import { analyticsConsentStore } from "@/lib/analytics-consent";
import { useI18n } from "@/lib/i18n";
import { Cookie } from "lucide-react";

const zh = {
  title: "我们尊重你的隐私",
  desc: "MindQuest 使用必要的会话 Cookie 让你保持登录；在你同意后，还会记录匿名产品事件来改进服务。测评数据保存在服务数据库中，绝不出售。",
  privacy: "阅读隐私政策",
  accept: "同意",
  decline: "拒绝",
};

const en: typeof zh = {
  title: "We respect your privacy",
  desc: "MindQuest uses an essential session cookie so you can stay signed in. With your consent, it also records anonymous product events to improve the service. Assessment data stays in the service database and is never sold.",
  privacy: "Read the Privacy Policy",
  accept: "Accept",
  decline: "Decline",
};

const ja: typeof zh = {
  title: "プライバシーを尊重します",
  desc: "MindQuestはログイン維持に必要なセッションCookieを使用します。同意いただいた場合、サービス改善のために匿名の製品イベントも記録します。評価データはサービスのデータベースに保存され、販売されることはありません。",
  privacy: "プライバシーポリシーを読む",
  accept: "同意する",
  decline: "拒否する",
};

export function CookieConsent() {
  const t = useI18n(zh, en, ja);
  const consent = useStorageValue(analyticsConsentStore);
  if (consent) return null;

  return (
    <div className="fixed inset-x-4 bottom-4 z-50 mx-auto max-w-xl rounded-2xl border border-navy-800/50 bg-navy-900/95 p-4 shadow-xl backdrop-blur">
      <div className="flex items-start gap-3">
        <div className="w-8 h-8 shrink-0 rounded-lg bg-cyan-500/15 text-cyan-400 flex items-center justify-center">
          <Cookie className="w-4 h-4" />
        </div>
        <div className="min-w-0 flex-1 text-xs leading-relaxed text-slate-400">
          <p className="font-semibold text-slate-100">{t.title}</p>
          <p className="mt-1">{t.desc}</p>
          <Link href="/privacy" className="mt-1 inline-block text-cyan-400 hover:text-cyan-300">
            {t.privacy}
          </Link>
        </div>
      </div>
      <div className="mt-3 flex justify-end gap-2">
        <button
          type="button"
          onClick={() => analyticsConsentStore.write("declined")}
          className="rounded-lg border border-white/15 px-3 py-1.5 text-xs font-semibold text-slate-300 transition-colors hover:bg-white/[0.06]"
        >
          {t.decline}
        </button>
        <button
          type="button"
          onClick={() => analyticsConsentStore.write("accepted")}
          className="rounded-lg bg-pink-500/90 px-3 py-1.5 text-xs font-semibold text-white hover:bg-pink-500"
        >
          {t.accept}
        </button>
      </div>
    </div>
  );
}
