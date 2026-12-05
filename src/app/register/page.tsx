"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import AuthShell from "@/components/auth-shell";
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
  asideTitle: "先建立一份可信的自我档案，再决定下一步。",
  asideSub: "MindQuest 把测评、报告、职业匹配和成长行动放在同一套记录里。你可以免费开始，并随时导出或删除自己的数据。",
  asidePoint1: "六项核心测评覆盖人格、智能、价值观、情商、能力与认知",
  asidePoint2: "结果不是标签，而是可解释、可复测的行动建议",
  asidePoint3: "本地优先，支持完整导出与删除",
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
  asideTitle: "Build a credible record of yourself before deciding what comes next.",
  asideSub: "MindQuest keeps assessments, reports, career fit, and growth actions in one place. Start free and export or delete your data at any time.",
  asidePoint1: "Six core assessments across personality, intelligence, values, EQ, capability, and cognition",
  asidePoint2: "Results are explainable, retakeable, and connected to concrete actions",
  asidePoint3: "Local-first storage with complete export and deletion",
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
  asideTitle: "信頼できる自己記録をつくり、次の一歩を決めましょう。",
  asideSub: "評価、レポート、キャリア適合、成長アクションを一つの記録にまとめます。無料で始められ、データはいつでも書き出し・削除できます。",
  asidePoint1: "性格・知能・価値観・EQ・能力・認知を網羅する6つの主要評価",
  asidePoint2: "ラベルではなく、説明可能で再受験できる行動提案",
  asidePoint3: "ローカル優先で、完全な書き出しと削除に対応",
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
    <AuthShell
      title={t.asideTitle}
      subtitle={t.asideSub}
      points={[t.asidePoint1, t.asidePoint2, t.asidePoint3]}
    >
      <div className="mq-surface animate-fade-up p-6 sm:p-8">
        <h1 className="text-2xl font-semibold text-[var(--mq-text)]">{t.title}</h1>
        <p className="mb-8 mt-2 text-sm leading-6 text-[var(--mq-muted)]">{t.sub}</p>
        {error && <div className="mb-4 rounded-md border border-red-500/25 bg-red-500/10 px-4 py-3 text-sm text-red-700">{error}</div>}
        <form onSubmit={handleSubmit} className="space-y-5">
          <label className="block">
            <span className="mb-1.5 block text-sm font-medium text-[var(--mq-text)]">{t.namePlaceholder}</span>
            <input name="name" placeholder={t.namePlaceholder} autoComplete="name" required className="mq-input" />
          </label>
          <label className="block">
            <span className="mb-1.5 block text-sm font-medium text-[var(--mq-text)]">{t.emailPlaceholder}</span>
            <input name="email" type="email" placeholder="name@example.com" autoComplete="email" required className="mq-input" />
          </label>
          <label className="block">
            <span className="mb-1.5 block text-sm font-medium text-[var(--mq-text)]">{t.passwordPlaceholder}</span>
            <span className="relative block">
              <input name="password" type={showPassword ? "text" : "password"} placeholder={t.passwordPlaceholder} autoComplete="new-password" required minLength={8} className="mq-input pr-12" />
              <button type="button" onClick={() => setShowPassword((v) => !v)} aria-label={showPassword ? t.hidePassword : t.showPassword} className="absolute right-1 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-md text-[var(--mq-muted)] hover:bg-[var(--mq-surface-muted)] hover:text-[var(--mq-text)]">
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </span>
          </label>
          <button type="submit" disabled={loading} className="mq-primary-btn w-full disabled:opacity-50">{loading ? t.submitting : <><UserPlus className="w-4 h-4" />{t.submit}</>}</button>
        </form>
        <p className="mt-4 text-xs leading-5 text-[var(--mq-muted)]">{t.ageNotice}</p>
        <p className="mt-6 border-t border-[var(--mq-border)] pt-5 text-sm text-[var(--mq-muted)]">{t.footer} <Link href="/login" className="font-medium text-[var(--mq-primary)] hover:underline">{t.footerLink}</Link></p>
        <div className="mt-4 flex flex-wrap justify-center gap-4 text-xs text-[var(--mq-subtle)]">
          <Link href="/privacy" className="hover:text-[var(--mq-text)]">{t.privacy}</Link>
          <Link href="/terms" className="hover:text-[var(--mq-text)]">{t.terms}</Link>
          <Link href="/data" className="hover:text-[var(--mq-text)]">{t.data}</Link>
        </div>
      </div>
    </AuthShell>
  );
}
