"use client";

import { useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import AppHeader from "@/components/app-header";
import { useI18n } from "@/lib/i18n";
import { Eye, EyeOff, LogIn } from "lucide-react";

const zh = {
  loading: "加载中...",
  title: "登录",
  sub: "继续你的测评之旅",
  registered: "账号已创建，请登录。",
  error: "邮箱或密码不正确",
  emailPlaceholder: "邮箱",
  passwordPlaceholder: "密码",
  showPassword: "显示密码",
  hidePassword: "隐藏密码",
  submitting: "登录中...",
  submit: "登录",
  footer: "还没有账号？",
  footerLink: "注册一个",
  forgot: "忘记密码？",
  privacy: "隐私政策",
  terms: "服务条款",
  data: "数据处理",
};

const en: typeof zh = {
  loading: "Loading...",
  title: "Sign In",
  sub: "Continue your assessment journey",
  registered: "Account created. Please sign in.",
  error: "Invalid email or password",
  emailPlaceholder: "Email",
  passwordPlaceholder: "Password",
  showPassword: "Show password",
  hidePassword: "Hide password",
  submitting: "Signing in...",
  submit: "Sign In",
  footer: "Don't have an account?",
  footerLink: "Create one",
  forgot: "Forgot password?",
  privacy: "Privacy",
  terms: "Terms",
  data: "Data",
};

const ja: typeof zh = {
  loading: "読み込み中...",
  title: "ログイン",
  sub: "評価の旅を続ける",
  registered: "アカウントが作成されました。ログインしてください。",
  error: "メールアドレスまたはパスワードが正しくありません",
  emailPlaceholder: "メールアドレス",
  passwordPlaceholder: "パスワード",
  showPassword: "パスワードを表示",
  hidePassword: "パスワードを隠す",
  submitting: "ログイン中...",
  submit: "ログイン",
  footer: "アカウントをお持ちでない方",
  footerLink: "作成する",
  forgot: "パスワードをお忘れですか？",
  privacy: "プライバシーポリシー",
  terms: "利用規約",
  data: "データの取り扱い",
};

export default function LoginPage() {
  const t = useI18n(zh, en, ja);
  return (
    <div className="min-h-screen bg-navy-950 text-white">
      <AppHeader />
      <div className="relative flex items-center justify-center px-4 overflow-hidden" style={{ minHeight: "calc(100vh - 56px)" }}>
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
  const t = useI18n(zh, en, ja);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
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
    <div className="relative w-full max-w-sm mq-surface rounded-2xl p-6 sm:p-8 animate-fade-up">
      <h1 className="text-xl font-semibold text-center mb-1">{t.title}</h1>
      <p className="text-sm text-slate-400 text-center mb-8">{t.sub}</p>
      {registered && <div className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 px-4 py-2.5 rounded-lg mb-4 text-xs">{t.registered}</div>}
      {error && <div className="bg-red-500/10 border border-red-500/20 text-red-400 px-4 py-2.5 rounded-lg mb-4 text-xs">{error}</div>}
      <form onSubmit={handleSubmit} className="space-y-4">
        <input name="email" type="email" placeholder={t.emailPlaceholder} aria-label={t.emailPlaceholder} autoComplete="email" required className="mq-input" />
        <div className="relative">
          <input name="password" type={showPassword ? "text" : "password"} placeholder={t.passwordPlaceholder} aria-label={t.passwordPlaceholder} autoComplete="current-password" required className="mq-input pr-11" />
          <button type="button" onClick={() => setShowPassword((v) => !v)} aria-label={showPassword ? t.hidePassword : t.showPassword} className="absolute right-1.5 top-1/2 -translate-y-1/2 p-1.5 rounded-md text-slate-500 hover:text-slate-300 transition-colors">
            {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          </button>
        </div>
        <button type="submit" disabled={loading} className="mq-primary-btn w-full py-2.5 disabled:opacity-50">{loading ? t.submitting : <><LogIn className="w-4 h-4" />{t.submit}</>}</button>
      </form>
      <div className="flex items-center justify-center gap-3 text-xs text-slate-400 mt-6">
        <span>{t.footer} <Link href="/register" className="text-indigo-400 hover:text-indigo-300">{t.footerLink}</Link></span>
        <span className="text-slate-600">·</span>
        <Link href="/forgot-password" className="text-slate-500 hover:text-slate-300 transition-colors">{t.forgot}</Link>
      </div>
      <div className="flex justify-center gap-4 text-[10px] text-slate-600 mt-4">
        <Link href="/privacy" className="hover:text-slate-400 transition-colors">{t.privacy}</Link>
        <Link href="/terms" className="hover:text-slate-400 transition-colors">{t.terms}</Link>
        <Link href="/data" className="hover:text-slate-400 transition-colors">{t.data}</Link>
      </div>
    </div>
  );
}
