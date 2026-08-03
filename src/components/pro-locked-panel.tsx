"use client";

import Link from "next/link";
import { ArrowRight, Lock } from "lucide-react";

export default function ProLockedPanel({ title, desc, cta }: { title: string; desc: string; cta: string }) {
  return (
    <section className="mb-10 rounded-xl border border-pink-500/25 bg-pink-500/10 p-6">
      <div className="flex items-center gap-2 mb-2">
        <Lock className="w-4 h-4 text-pink-400" />
        <h3 className="text-sm font-semibold text-pink-400">{title}</h3>
      </div>
      <p className="text-xs text-slate-400 mb-4">{desc}</p>
      <Link href="/pricing" className="inline-flex items-center gap-1.5 text-xs px-4 py-2 rounded-lg bg-pink-500 text-white font-semibold hover:bg-pink-400 transition-colors">
        {cta}<ArrowRight className="w-3.5 h-3.5" />
      </Link>
    </section>
  );
}
