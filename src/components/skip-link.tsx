"use client";

import { useI18n } from "@/lib/i18n";

const zh = { label: "跳到内容" };
const en = { label: "Skip to content" };
const ja = { label: "コンテンツへスキップ" };

export default function SkipLink() {
  const t = useI18n(zh, en, ja);
  return (
    <a
      href="#main"
      className="skip-link"
      onClick={(e) => {
        e.preventDefault();
        const main = document.querySelector("main");
        if (main) {
          main.setAttribute("tabindex", "-1");
          main.focus();
        }
      }}
    >
      {t.label}
    </a>
  );
}
