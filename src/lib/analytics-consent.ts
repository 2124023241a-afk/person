"use client";

import { createStorageStore } from "@/lib/local-storage";
import { parseAnalyticsConsent, type AnalyticsConsent } from "@/lib/analytics-consent-value";

export const analyticsConsentStore = createStorageStore<AnalyticsConsent>(
  "mq-cookie-consent",
  parseAnalyticsConsent
);
