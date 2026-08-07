"use client";

import { createContext, useContext, useEffect } from "react";
import { createStorageStore, useStorageValue } from "@/lib/local-storage";
import { jaFor } from "@/lib/translations-ja";

export type Lang = "zh" | "en" | "ja";

const LANG_KEY = "mq-lang";
const langStore = createStorageStore<Lang>(
  LANG_KEY,
  (raw) => (raw === "en" || raw === "zh" || raw === "ja" ? raw : null),
  (value) => value
);

interface LangContextValue {
  lang: Lang;
  setLang: (l: Lang) => void;
}

const LangContext = createContext<LangContextValue>({ lang: "zh", setLang: () => {} });

export function useLang() {
  return useContext(LangContext);
}

// Returns the dictionary matching the active language.
// zh/en must have the same shape. When Japanese is active and no ja dict is
// provided, the English dict is overlaid with the global Japanese catalog.
export function useI18n<Z extends Record<string, unknown>, E extends Record<string, unknown>, J extends Record<string, unknown> = E>(zh: Z, en: E, ja?: J) {
  const { lang } = useLang();
  if (lang === "zh") return zh as Z & E & J;
  if (lang === "ja") return (ja ?? jaFor(en)) as Z & E & J;
  return en as Z & E & J;
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const lang = useStorageValue(langStore) ?? "zh";

  useEffect(() => {
    document.documentElement.lang = lang === "zh" ? "zh-CN" : lang === "ja" ? "ja" : "en";
  }, [lang]);

  function setLang(l: Lang) {
    langStore.write(l);
  }

  return <LangContext.Provider value={{ lang, setLang }}>{children}</LangContext.Provider>;
}

export function LangToggle({ className = "" }: { className?: string }) {
  const { lang, setLang } = useLang();
  const next = lang === "zh" ? "en" : lang === "en" ? "ja" : "zh";
  const label = lang === "zh" ? "EN" : lang === "en" ? "日本語" : "中文";
  return (
    <button
      type="button"
      onClick={() => setLang(next)}
      className={"text-xs px-2.5 py-1 rounded-md border border-slate-600 text-slate-300 hover:bg-slate-700 transition-colors whitespace-nowrap text-center min-w-[52px] " + className}
      aria-label="Switch language"
    >
      {label}
    </button>
  );
}
