"use client";

import Link from "next/link";
import { useEffect } from "react";
import { useStorageValue } from "@/lib/local-storage";
import { analyticsConsentStore } from "@/lib/analytics-consent";
import { useI18n } from "@/lib/i18n";
import { Cookie } from "lucide-react";

const zh = {
  title: "我们尊重你的隐私",
  desc: "必要的会话 Cookie 用于保持登录。选择同意后，我们才会记录匿名产品事件来改进服务。",
  privacy: "阅读隐私政策",
  accept: "同意",
  decline: "拒绝",
};

const en: typeof zh = {
  title: "We respect your privacy",
  desc: "Essential session cookies keep you signed in. With your consent, we also record anonymous product events to improve the service.",
  privacy: "Read the Privacy Policy",
  accept: "Accept",
  decline: "Decline",
};

const ja: typeof zh = {
  title: "プライバシーを尊重します",
  desc: "ログイン維持には必要なセッションCookieを使用します。同意いただいた場合のみ、サービス改善のために匿名の製品イベントを記録します。",
  privacy: "プライバシーポリシーを読む",
  accept: "同意する",
  decline: "拒否する",
};

export function CookieConsent() {
  const t = useI18n(zh, en, ja);
  const consent = useStorageValue(analyticsConsentStore);

  useEffect(() => {
    if (consent) {
      delete document.body.dataset.consent;
      return;
    }
    document.body.dataset.consent = "pending";
    return () => {
      delete document.body.dataset.consent;
    };
  }, [consent]);

  if (consent) return null;

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-50 px-3 pb-3 sm:px-5 sm:pb-5">
      <section
        role="region"
        aria-label={t.title}
        className="pointer-events-auto mx-auto flex w-full max-w-3xl flex-col gap-3 rounded-lg border border-[var(--mq-border-strong)] bg-[var(--mq-bg-elevated)] p-4 shadow-[0_18px_50px_-24px_rgba(23,32,42,0.35)] sm:flex-row sm:items-center"
      >
        <div className="flex min-w-0 flex-1 items-start gap-3">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-[var(--mq-accent-soft)] text-[var(--mq-accent)]">
            <Cookie className="h-4 w-4" />
          </div>
          <div className="min-w-0 text-sm leading-6 text-[var(--mq-muted)]">
            <p className="font-semibold text-[var(--mq-text)]">{t.title}</p>
            <p className="mt-0.5">{t.desc}</p>
            <Link href="/privacy" className="mt-1 inline-block font-medium text-[var(--mq-accent)] hover:underline">
              {t.privacy}
            </Link>
          </div>
        </div>
        <div className="flex shrink-0 gap-2 sm:justify-end">
          <button
            type="button"
            onClick={() => analyticsConsentStore.write("declined")}
            className="mq-ghost-btn min-h-11 flex-1 px-4 text-sm sm:flex-none"
          >
            {t.decline}
          </button>
          <button
            type="button"
            onClick={() => analyticsConsentStore.write("accepted")}
            className="mq-primary-btn min-h-11 flex-1 px-4 text-sm sm:flex-none"
          >
            {t.accept}
          </button>
        </div>
      </section>
    </div>
  );
}
