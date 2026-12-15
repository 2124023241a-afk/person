"use client";

import { useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import AuthShell from "@/components/auth-shell";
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
  asideTitle: "回到你的成长档案，继续看清下一步。",
  asideSub: "测评结果、历史趋势和行动建议保存在同一个地方。登录后可以从上次停下的位置继续。",
  asidePoint1: "六项核心测评与补充档案集中管理",
  asidePoint2: "报告支持复测对比、历史趋势与导出",
  asidePoint3: "中英日界面与完整隐私控制",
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
  asideTitle: "Return to your growth record and see the next step clearly.",
  asideSub: "Assessment results, trends, and recommendations stay together. Sign in to continue where you left off.",
  asidePoint1: "Six core assessments and supporting profiles in one place",
  asidePoint2: "Reports with retake comparisons, trends, and export",
  asidePoint3: "Chinese, English, and Japanese with clear privacy controls",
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
  asideTitle: "成長記録に戻り、次の一歩を明確にしましょう。",
  asideSub: "評価結果、変化、おすすめを同じ場所で管理します。前回の続きから再開できます。",
  asidePoint1: "6つの主要評価と補助プロフィールを一元管理",
  asidePoint2: "再受験の比較、履歴、書き出しに対応したレポート",
  asidePoint3: "中国語・英語・日本語と明確なプライバシー管理",
};

export default function LoginPage() {
  const t = useI18n(zh, en, ja);
  return (
    <AuthShell
      title={t.asideTitle}
      subtitle={t.asideSub}
      points={[t.asidePoint1, t.asidePoint2, t.asidePoint3]}
    >
      <Suspense fallback={<div className="text-sm text-[var(--mq-muted)]">{t.loading}</div>}>
        <LoginContent />
      </Suspense>
    </AuthShell>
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
    <div className="mq-surface animate-fade-up p-6 sm:p-8">
      <h1 className="text-2xl font-semibold text-[var(--mq-text)]">{t.title}</h1>
      <p className="mb-8 mt-2 text-sm leading-6 text-[var(--mq-muted)]">{t.sub}</p>
      {registered && <div className="mb-4 rounded-md border border-emerald-500/25 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-700">{t.registered}</div>}
      {error && <div className="mb-4 rounded-md border border-red-500/25 bg-red-500/10 px-4 py-3 text-sm text-red-700">{error}</div>}
      <form onSubmit={handleSubmit} className="space-y-5">
        <label className="block">
          <span className="mb-1.5 block text-sm font-medium text-[var(--mq-text)]">{t.emailPlaceholder}</span>
          <input name="email" type="email" placeholder="name@example.com" autoComplete="email" required className="mq-input" />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-sm font-medium text-[var(--mq-text)]">{t.passwordPlaceholder}</span>
          <span className="relative block">
            <input name="password" type={showPassword ? "text" : "password"} placeholder={t.passwordPlaceholder} autoComplete="current-password" required className="mq-input pr-12" />
            <button type="button" onClick={() => setShowPassword((v) => !v)} aria-label={showPassword ? t.hidePassword : t.showPassword} className="absolute right-1 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-md text-[var(--mq-muted)] hover:bg-[var(--mq-surface-muted)] hover:text-[var(--mq-text)]">
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </span>
        </label>
        <button type="submit" disabled={loading} className="mq-primary-btn w-full disabled:opacity-50">{loading ? t.submitting : <><LogIn className="w-4 h-4" />{t.submit}</>}</button>
      </form>
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--mq-border)] pt-5 text-sm text-[var(--mq-muted)]">
        <span>{t.footer} <Link href="/register" className="font-medium text-[var(--mq-primary)] hover:underline">{t.footerLink}</Link></span>
        <Link href="/forgot-password" className="text-[var(--mq-muted)] hover:text-[var(--mq-text)]">{t.forgot}</Link>
      </div>
      <div className="mt-4 flex flex-wrap justify-center gap-4 text-xs text-[var(--mq-subtle)]">
        <Link href="/privacy" className="hover:text-[var(--mq-text)]">{t.privacy}</Link>
        <Link href="/terms" className="hover:text-[var(--mq-text)]">{t.terms}</Link>
        <Link href="/data" className="hover:text-[var(--mq-text)]">{t.data}</Link>
      </div>
    </div>
  );
}
