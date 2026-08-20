"use client";

import { createStorageStore } from "@/lib/local-storage";

export const analyticsConsentStore = createStorageStore<"accepted">(
  "mq-cookie-consent",
  (raw) => (raw === "accepted" ? "accepted" : null)
);
