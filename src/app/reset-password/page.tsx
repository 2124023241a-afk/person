"use client";

import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import AppHeader from "@/components/app-header";
import { useI18n } from "@/lib/i18n";
import { Eye, EyeOff } from "lucide-react";

const zh = {
  back: "返回",
  title: "设置新密码",
  password: "新密码（至少 8 位）",
  showPassword: "显示密码",
  hidePassword: "隐藏密码",
  submit: "重置密码",
  submitting: "提交中...",
  done: "密码已重置，请登录。",
  invalid: "链接无效或已过期。",
  goLogin: "去登录",
};

const en: typeof zh = {
  back: "Back",
  title: "Set a New Password",
  password: "New password (min 8 characters)",
  showPassword: "Show password",
  hidePassword: "Hide password",
  submit: "Reset Password",
  submitting: "Submitting...",
  done: "Password reset. Please sign in.",
  invalid: "Reset link is invalid or expired.",
  goLogin: "Go to Sign In",
};

function ResetContent() {
  const params = useSearchParams();
  const t = useI18n(zh, en);
  const token = params.get("token") || "";
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit() {
    setBusy(true);
    const res = await fetch("/api/user/reset-password", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token, newPassword: password }),
    });
    const data = await res.json();
    setMessage(res.ok ? t.done : data.error || t.invalid);
    setBusy(false);
  }

  return (
    <div className="w-full max-w-sm mq-surface rounded-2xl p-6 sm:p-8">
      <h1 className="text-xl font-semibold text-center mb-6">{t.title}</h1>
      <div className="relative mb-4">
        <input value={password} onChange={(e) => setPassword(e.target.value)} placeholder={t.password} aria-label={t.password} type={showPassword ? "text" : "password"} autoComplete="new-password" minLength={6} className="mq-input pr-11" />
        <button type="button" onClick={() => setShowPassword((v) => !v)} aria-label={showPassword ? t.hidePassword : t.showPassword} className="absolute right-1.5 top-1/2 -translate-y-1/2 p-1.5 rounded-md text-slate-500 hover:text-slate-300 transition-colors">
          {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
        </button>
      </div>
      <button onClick={submit} disabled={busy || password.length < 6} className="mq-primary-btn w-full py-2.5 disabled:opacity-50">
        {busy ? t.submitting : t.submit}
      </button>
      {message && (
        <div className="mt-4 text-xs text-center">
          <p className={message === t.done ? "text-emerald-400" : "text-amber-400"}>{message}</p>
          {message === t.done && <Link href="/login" className="text-indigo-400 hover:text-indigo-300 mt-2 inline-block">{t.goLogin}</Link>}
        </div>
      )}
    </div>
  );
}

export default function ResetPasswordPage() {
  const t = useI18n(zh, en);
  return (
    <div className="min-h-screen bg-navy-950 text-white">
      <AppHeader backTo="/login" backLabel={t.back} />
      <div className="flex items-center justify-center px-4" style={{ minHeight: "calc(100vh - 56px)" }}>
        <Suspense fallback={<div className="text-sm text-slate-400">{t.submitting}</div>}>
          <ResetContent />
        </Suspense>
      </div>
    </div>
  );
}
