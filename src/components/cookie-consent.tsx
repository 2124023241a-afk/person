"use client";

import Link from "next/link";
import { useStorageValue } from "@/lib/local-storage";
import { analyticsConsentStore } from "@/lib/analytics-consent";
import { Cookie } from "lucide-react";

export function CookieConsent() {
  const consent = useStorageValue(analyticsConsentStore);
  if (consent) return null;

  function accept() {
    analyticsConsentStore.write("accepted");
  }

  return (
    <div className="fixed inset-x-4 bottom-4 z-50 mx-auto max-w-xl rounded-2xl border border-navy-800/50 bg-navy-900/95 p-4 shadow-xl backdrop-blur">
      <div className="flex items-start gap-3">
        <div className="w-8 h-8 shrink-0 rounded-lg bg-cyan-500/15 text-cyan-400 flex items-center justify-center">
          <Cookie className="w-4 h-4" />
        </div>
        <div className="min-w-0 flex-1 text-xs leading-relaxed text-slate-400">
          <p className="font-semibold text-slate-100">We respect your privacy</p>
          <p className="mt-1">
            MindQuest uses an essential session cookie so you can stay signed in.
            Your assessment data stays in the service database and is never sold.
            See our{" "}
            <Link href="/privacy" className="text-cyan-400 hover:text-cyan-300">
              Privacy Policy
            </Link>
            .
          </p>
        </div>
        <button
          type="button"
          onClick={accept}
          className="shrink-0 rounded-lg bg-pink-500/90 px-3 py-1.5 text-xs font-semibold text-white hover:bg-pink-500"
        >
          Accept
        </button>
      </div>
    </div>
  );
}
