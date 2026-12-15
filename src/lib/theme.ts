"use client";

import { createStorageStore, useStorageValue } from "@/lib/local-storage";
import { THEME_KEY } from "@/lib/theme-key";
import { parseTheme, type Theme } from "@/lib/theme-value";

export type { Theme } from "@/lib/theme-value";

export const themeStore = createStorageStore<Theme>(
  THEME_KEY,
  parseTheme
);

export function useTheme(): Theme {
  return useStorageValue(themeStore) ?? "light";
}

export function setTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  document.documentElement.style.colorScheme = theme;
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", theme === "dark" ? "#111315" : "#f4f6f8");
  themeStore.write(theme);
}
