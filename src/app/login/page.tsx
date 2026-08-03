"use client";

import { useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import AppHeader from "@/components/app-header";
import { useI18n } from "@/lib/i18n";
import { LogIn } from "lucide-react";

const zh = {
  loading: "加载中...",
  title: "登录",
  sub: "继续你的测评之旅",
  registered: "账号已创建，请登录。",
  error: "邮箱或密码不正确",
  emailPlaceholder: "邮箱",
  passwordPlaceholder: "密码",
  submitting: "登录中...",
  submit: "登录",
  footer: "还没有账号？",
  footerLink: "注册一个",
};

const en: typeof zh = {
  loading: "Loading...",
  title: "Sign In",
  sub: "Continue your assessment journey",
  registered: "Account created. Please sign in.",
  error: "Invalid email or password",
  emailPlaceholder: "Email",
  passwordPlaceholder: "Password",
  submitting: "Signing in...",
  submit: "Sign In",
  footer: "Don't have an account?",
  footerLink: "Create one",
};

export default function LoginPage() {
  const t = useI18n(zh, en);
  return (
    <div className="min-h-screen bg-navy-950 text-white">
      <AppHeader />
      <div className="flex items-center justify-center px-4" style={{ minHeight: "calc(100vh - 56px)" }}>
        <Suspense fallback={<div className="text-sm text-slate-400">{t.loading}</div>}>
          <LoginContent />
        </Suspense>
      </div>
    </div>
  );
}

function LoginContent() {
  const router = useRouter();
  const params = useSearchParams();
  const t = useI18n(zh, en);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const registered = params.get("registered");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(""); setLoading(true);
    const form = new FormData(e.currentTarget);
    const res = await fetch("/api/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email: form.get("email") as string, password: form.get("password") as string }) });
    if (!res.ok) { setError(t.error); setLoading(false); }
    else { setLoading(false); router.push("/dashboard"); router.refresh(); }
  }

  return (
    <div className="w-full max-w-sm">
      <h1 className="text-xl font-semibold text-center mb-1">{t.title}</h1>
      <p className="text-sm text-slate-400 text-center mb-8">{t.sub}</p>
      {registered && <div className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 px-4 py-2.5 rounded-lg mb-4 text-xs">{t.registered}</div>}
      {error && <div className="bg-red-500/10 border border-red-500/20 text-red-400 px-4 py-2.5 rounded-lg mb-4 text-xs">{error}</div>}
      <form onSubmit={handleSubmit} className="space-y-4">
        <input name="email" type="email" placeholder={t.emailPlaceholder} required className="w-full px-4 py-2.5 rounded-lg bg-navy-900 border border-slate-600 text-white placeholder:text-slate-400 text-sm focus:outline-none focus:border-indigo-500 transition-colors" />
        <input name="password" type="password" placeholder={t.passwordPlaceholder} required className="w-full px-4 py-2.5 rounded-lg bg-navy-900 border border-slate-600 text-white placeholder:text-slate-400 text-sm focus:outline-none focus:border-indigo-500 transition-colors" />
        <button type="submit" disabled={loading} className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-lg bg-indigo-500 text-white text-sm font-semibold hover:bg-indigo-400 transition-colors disabled:opacity-50">{loading ? t.submitting : <><LogIn className="w-4 h-4" />{t.submit}</>}</button>
      </form>
      <p className="text-xs text-slate-400 text-center mt-6">{t.footer} <Link href="/register" className="text-indigo-400 hover:text-indigo-300">{t.footerLink}</Link></p>
    </div>
  );
}
