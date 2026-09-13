"use client";

import { createStorageStore } from "@/lib/local-storage";

export const analyticsConsentStore = createStorageStore<"accepted" | "declined">(
  "mq-cookie-consent",
  (raw) => (raw === "accepted" || raw === "declined" ? raw : null)
);
