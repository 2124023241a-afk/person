"use client";

import { useState } from "react";
import { useI18n } from "@/lib/i18n";
import { Check, Plus } from "lucide-react";

const zh = {
  add: "加入目标",
  added: "已加入",
};

const en: typeof zh = {
  add: "Add to Goals",
  added: "Added",
};

export default function AddGoalButton({ title, className = "" }: { title: string; className?: string }) {
  const t = useI18n(zh, en);
  const [added, setAdded] = useState(false);
  const [busy, setBusy] = useState(false);

  async function add() {
    if (busy || added) return;
    setBusy(true);
    const res = await fetch("/api/growth/goals", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title }),
    });
    setBusy(false);
    if (res.ok) setAdded(true);
  }

  return (
    <button
      onClick={add}
      disabled={busy}
      className={
        "inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1.5 text-[10px] font-medium transition-colors " +
        (added
          ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-400"
          : "border-indigo-500/25 bg-indigo-500/10 text-indigo-400 hover:bg-indigo-500/20") +
        " " + className
      }
    >
      {added ? <Check className="w-3 h-3" /> : <Plus className="w-3 h-3" />}
      {added ? t.added : t.add}
    </button>
  );
}
