"use client";

import { createStorageStore, useStorageValue } from "@/lib/local-storage";
import { THEME_KEY } from "@/lib/theme-key";

export type Theme = "light" | "dark";

export const themeStore = createStorageStore<Theme>(
  THEME_KEY,
  (raw) => (raw === "light" || raw === "dark" ? raw : null)
);

export function useTheme(): Theme {
  return useStorageValue(themeStore) ?? "dark";
}

export function setTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  document.documentElement.style.colorScheme = theme;
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", theme === "dark" ? "#0d0e12" : "#f7f8fa");
  themeStore.write(theme);
}
