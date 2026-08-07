"use client";

import { useState } from "react";
import Link from "next/link";
import AppHeader from "@/components/app-header";
import { useI18n } from "@/lib/i18n";

const zh = {
  back: "返回",
  title: "找回密码",
  desc: "输入注册邮箱，本地模式会直接显示重置链接。",
  email: "邮箱",
  submit: "发送重置链接",
  sending: "处理中...",
  done: "已生成重置链接",
  resetUrl: "重置链接（本地模式）：",
  openReset: "打开重置页",
};

const en: typeof zh = {
  back: "Back",
  title: "Reset Password",
  desc: "Enter your registered email. Local mode shows the reset link directly.",
  email: "Email",
  submit: "Send Reset Link",
  sending: "Working...",
  done: "Reset link generated",
  resetUrl: "Reset link (local mode):",
  openReset: "Open Reset Page",
};

export default function ForgotPasswordPage() {
  const t = useI18n(zh, en);
  const [email, setEmail] = useState("");
  const [resetUrl, setResetUrl] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function submit() {
    setBusy(true);
    const res = await fetch("/api/user/forgot-password", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    });
    const data = await res.json();
    setResetUrl(data.devResetUrl || null);
    setBusy(false);
  }

  return (
    <div className="min-h-screen bg-navy-950 text-white">
      <AppHeader backTo="/login" backLabel={t.back} />
      <div className="flex items-center justify-center px-4" style={{ minHeight: "calc(100vh - 56px)" }}>
        <div className="w-full max-w-sm mq-surface rounded-2xl p-6 sm:p-8">
          <h1 className="text-xl font-semibold text-center mb-1">{t.title}</h1>
          <p className="text-sm text-slate-400 text-center mb-8">{t.desc}</p>
          <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder={t.email} aria-label={t.email} type="email" className="mq-input mb-4" />
          <button onClick={submit} disabled={busy || !email} className="mq-primary-btn w-full py-2.5 disabled:opacity-50">
            {busy ? t.sending : t.submit}
          </button>
          {resetUrl && (
            <div className="mt-4 rounded-lg border border-emerald-500/20 bg-emerald-500/5 p-3">
              <p className="text-xs text-emerald-400 mb-2">{t.done}</p>
              <p className="text-[10px] text-slate-500 break-all">{t.resetUrl} {resetUrl}</p>
              <Link href={resetUrl} className="text-xs text-emerald-400 hover:text-emerald-300 mt-2 inline-block">{t.openReset}</Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
