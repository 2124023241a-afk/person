"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { useStorageValue } from "@/lib/local-storage";
import { analyticsConsentStore } from "@/lib/analytics-consent";

export default function AnalyticsTracker() {
  const pathname = usePathname();
  const consent = useStorageValue(analyticsConsentStore);

  useEffect(() => {
    if (consent !== "accepted") return;
    fetch("/api/analytics", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ event: "page_view", path: pathname }),
    }).catch(() => {});
  }, [pathname, consent]);

  useEffect(() => {
    if (consent !== "accepted") return;
    function handleClick(event: MouseEvent) {
      const el = (event.target as Element | null)?.closest?.("[data-track-event]") as HTMLElement | null;
      const eventName = el?.getAttribute("data-track-event");
      if (!eventName) return;
      const label = el?.getAttribute("data-track-label") || pathname;
      fetch("/api/analytics", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ event: eventName, path: pathname, meta: { label } }),
      }).catch(() => {});
    }
    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, [pathname, consent]);

  return null;
}
