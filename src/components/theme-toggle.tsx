"use client";

import { flushSync } from "react-dom";
import { Moon, Sun } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useLang } from "@/lib/i18n";
import { setTheme, useTheme } from "@/lib/theme";

export default function ThemeToggle() {
  const { lang } = useLang();
  const light = useTheme() === "light";

  function apply(next: boolean) {
    const update = () => setTheme(next ? "light" : "dark");
    const doc = document as Document & { startViewTransition?: (cb: () => void) => void };
    if (doc.startViewTransition) {
      doc.startViewTransition(() => flushSync(update));
    } else {
      update();
    }
  }

  function toggle() {
    apply(!light);
  }

  const label =
    lang === "zh"
      ? "切换浅色/深色主题"
      : lang === "ja"
        ? "ライト/ダークテーマを切り替え"
        : "Toggle light or dark theme";

  return (
    <button
      type="button"
      onClick={toggle}
      className="mq-nav-link"
      aria-label={label}
      title={label}
      aria-pressed={light}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={light ? "moon" : "sun"}
          initial={{ opacity: 0, rotate: -30, scale: 0.6 }}
          animate={{ opacity: 1, rotate: 0, scale: 1 }}
          exit={{ opacity: 0, rotate: 30, scale: 0.6 }}
          transition={{ duration: 0.18, ease: "easeOut" }}
          className="inline-flex"
        >
          {light ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
        </motion.span>
      </AnimatePresence>
    </button>
  );
}
