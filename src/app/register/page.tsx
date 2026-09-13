"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import AppHeader from "@/components/app-header";
import { useI18n } from "@/lib/i18n";
import { Eye, EyeOff, UserPlus } from "lucide-react";

const zh = {
  title: "创建账号",
  sub: "开启你的自我探索之旅",
  namePlaceholder: "姓名",
  emailPlaceholder: "邮箱",
  passwordPlaceholder: "密码（至少 8 位）",
  showPassword: "显示密码",
  hidePassword: "隐藏密码",
  submitting: "创建中...",
  submit: "创建账号",
  footer: "已有账号？",
  footerLink: "登录",
  failed: "注册失败",
  privacy: "隐私政策",
  terms: "服务条款",
  data: "数据处理",
  ageNotice: "注册即表示你已满 16 岁，并同意服务条款与隐私政策。",
};

const en: typeof zh = {
  title: "Create Account",
  sub: "Begin your self-discovery journey",
  namePlaceholder: "Full Name",
  emailPlaceholder: "Email",
  passwordPlaceholder: "Password (min 8 characters)",
  showPassword: "Show password",
  hidePassword: "Hide password",
  submitting: "Creating...",
  submit: "Create Account",
  footer: "Already have an account?",
  footerLink: "Sign in",
  failed: "Registration failed",
  privacy: "Privacy",
  terms: "Terms",
  data: "Data",
  ageNotice: "By creating an account you confirm you are 16 or older and agree to the Terms and Privacy Policy.",
};

const ja: typeof zh = {
  title: "アカウント作成",
  sub: "自己発見の旅を始める",
  namePlaceholder: "名前",
  emailPlaceholder: "メールアドレス",
  passwordPlaceholder: "パスワード（8文字以上）",
  showPassword: "パスワードを表示",
  hidePassword: "パスワードを隠す",
  submitting: "作成中...",
  submit: "アカウントを作成",
  footer: "すでにアカウントをお持ちの方",
  footerLink: "ログイン",
  failed: "登録に失敗しました",
  privacy: "プライバシーポリシー",
  terms: "利用規約",
  data: "データの取り扱い",
  ageNotice: "アカウント作成により、16歳以上であり、利用規約とプライバシーポリシーに同意するものとします。",
};

export default function RegisterPage() {
  const router = useRouter();
  const t = useI18n(zh, en, ja);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setError(""); setLoading(true);
    const form = new FormData(e.currentTarget);
    const ref = new URLSearchParams(window.location.search).get("ref") || localStorage.getItem("mq-ref") || "";
    if (ref) localStorage.setItem("mq-ref", ref);
    const res = await fetch("/api/register", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ name: form.get("name") as string, email: form.get("email") as string, password: form.get("password") as string, ref }) });
    if (res.ok) { router.push("/dashboard"); router.refresh(); } else { const d = await res.json(); setError(d.error || t.failed); }
    setLoading(false);
  }

  return (
    <div className="min-h-screen bg-navy-950 text-white">
      <AppHeader />
      <div className="relative flex items-center justify-center px-4 overflow-hidden" style={{ minHeight: "calc(100vh - 56px)" }}>
        <div className="relative w-full max-w-sm mq-surface rounded-2xl p-6 sm:p-8 animate-fade-up">
          <h1 className="text-xl font-semibold text-center mb-1">{t.title}</h1>
          <p className="text-sm text-slate-400 text-center mb-8">{t.sub}</p>
          {error && <div className="bg-red-500/10 border border-red-500/20 text-red-400 px-4 py-2.5 rounded-lg mb-4 text-xs">{error}</div>}
          <form onSubmit={handleSubmit} className="space-y-4">
            <input name="name" placeholder={t.namePlaceholder} aria-label={t.namePlaceholder} autoComplete="name" required className="mq-input" />
            <input name="email" type="email" placeholder={t.emailPlaceholder} aria-label={t.emailPlaceholder} autoComplete="email" required className="mq-input" />
            <div className="relative">
              <input name="password" type={showPassword ? "text" : "password"} placeholder={t.passwordPlaceholder} aria-label={t.passwordPlaceholder} autoComplete="new-password" required minLength={8} className="mq-input pr-11" />
              <button type="button" onClick={() => setShowPassword((v) => !v)} aria-label={showPassword ? t.hidePassword : t.showPassword} className="absolute right-1.5 top-1/2 -translate-y-1/2 p-1.5 rounded-md text-slate-500 hover:text-slate-300 transition-colors">
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
            <button type="submit" disabled={loading} className="mq-primary-btn w-full py-2.5 disabled:opacity-50">{loading ? t.submitting : <><UserPlus className="w-4 h-4" />{t.submit}</>}</button>
          </form>
          <p className="text-[10px] text-slate-500 text-center mt-4 leading-relaxed">{t.ageNotice}</p>
          <p className="text-xs text-slate-400 text-center mt-6">{t.footer} <Link href="/login" className="text-indigo-400 hover:text-indigo-300">{t.footerLink}</Link></p>
          <div className="flex justify-center gap-4 text-[10px] text-slate-600 mt-4">
            <Link href="/privacy" className="hover:text-slate-400 transition-colors">{t.privacy}</Link>
            <Link href="/terms" className="hover:text-slate-400 transition-colors">{t.terms}</Link>
            <Link href="/data" className="hover:text-slate-400 transition-colors">{t.data}</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
