"use client";

import { useEffect, useState } from "react";
import { useI18n } from "@/lib/i18n";
import { Download } from "lucide-react";

const zh = { install: "安装应用" };
const en = { install: "Install" };
const ja = { install: "アプリをインストール" };

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
}

export default function PwaInstallButton({ className = "" }: { className?: string }) {
  const t = useI18n(zh, en, ja);
  const [prompt, setPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [installed, setInstalled] = useState(false);

  useEffect(() => {
    function onPrompt(e: Event) {
      e.preventDefault();
      setPrompt(e as BeforeInstallPromptEvent);
    }
    function onInstalled() {
      setInstalled(true);
      setPrompt(null);
    }
    window.addEventListener("beforeinstallprompt", onPrompt);
    window.addEventListener("appinstalled", onInstalled);
    return () => {
      window.removeEventListener("beforeinstallprompt", onPrompt);
      window.removeEventListener("appinstalled", onInstalled);
    };
  }, []);

  if (!prompt || installed) return null;

  return (
    <button
      onClick={async () => {
        await prompt.prompt();
        setPrompt(null);
      }}
      className={"inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-md bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 hover:bg-emerald-500/20 transition-colors " + className}
    >
      <Download className="w-3.5 h-3.5" />
      {t.install}
    </button>
  );
}
