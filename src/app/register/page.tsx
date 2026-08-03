"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import AppHeader from "@/components/app-header";
import { useI18n } from "@/lib/i18n";
import { UserPlus } from "lucide-react";

const zh = {
  title: "创建账号",
  sub: "开启你的自我探索之旅",
  namePlaceholder: "姓名",
  emailPlaceholder: "邮箱",
  passwordPlaceholder: "密码（至少 6 位）",
  submitting: "创建中...",
  submit: "创建账号",
  footer: "已有账号？",
  footerLink: "登录",
  failed: "注册失败",
};

const en: typeof zh = {
  title: "Create Account",
  sub: "Begin your self-discovery journey",
  namePlaceholder: "Full Name",
  emailPlaceholder: "Email",
  passwordPlaceholder: "Password (min 6 characters)",
  submitting: "Creating...",
  submit: "Create Account",
  footer: "Already have an account?",
  footerLink: "Sign in",
  failed: "Registration failed",
};

export default function RegisterPage() {
  const router = useRouter();
  const t = useI18n(zh, en);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setError(""); setLoading(true);
    const form = new FormData(e.currentTarget);
    const res = await fetch("/api/register", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ name: form.get("name") as string, email: form.get("email") as string, password: form.get("password") as string }) });
    if (res.ok) { router.push("/login?registered=true"); } else { const d = await res.json(); setError(d.error || t.failed); }
    setLoading(false);
  }

  return (
    <div className="min-h-screen bg-navy-950 text-white">
      <AppHeader />
      <div className="flex items-center justify-center px-4" style={{ minHeight: "calc(100vh - 56px)" }}>
        <div className="w-full max-w-sm">
          <h1 className="text-xl font-semibold text-center mb-1">{t.title}</h1>
          <p className="text-sm text-slate-400 text-center mb-8">{t.sub}</p>
          {error && <div className="bg-red-500/10 border border-red-500/20 text-red-400 px-4 py-2.5 rounded-lg mb-4 text-xs">{error}</div>}
          <form onSubmit={handleSubmit} className="space-y-4">
            <input name="name" placeholder={t.namePlaceholder} required className="w-full px-4 py-2.5 rounded-lg bg-navy-900 border border-slate-600 text-white placeholder:text-slate-400 text-sm focus:outline-none focus:border-indigo-500 transition-colors" />
            <input name="email" type="email" placeholder={t.emailPlaceholder} required className="w-full px-4 py-2.5 rounded-lg bg-navy-900 border border-slate-600 text-white placeholder:text-slate-400 text-sm focus:outline-none focus:border-indigo-500 transition-colors" />
            <input name="password" type="password" placeholder={t.passwordPlaceholder} required minLength={6} className="w-full px-4 py-2.5 rounded-lg bg-navy-900 border border-slate-600 text-white placeholder:text-slate-400 text-sm focus:outline-none focus:border-indigo-500 transition-colors" />
            <button type="submit" disabled={loading} className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-lg bg-indigo-500 text-white text-sm font-semibold hover:bg-indigo-400 transition-colors disabled:opacity-50">{loading ? t.submitting : <><UserPlus className="w-4 h-4" />{t.submit}</>}</button>
          </form>
          <p className="text-xs text-slate-400 text-center mt-6">{t.footer} <Link href="/login" className="text-indigo-400 hover:text-indigo-300">{t.footerLink}</Link></p>
        </div>
      </div>
    </div>
  );
}
