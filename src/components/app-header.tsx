"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useLang, LangToggle } from "@/lib/i18n";
import ThemeToggle from "@/components/theme-toggle";
import { useAuth } from "@/components/providers";
import {
  ArrowLeft,
  ArrowRight,
  Briefcase,
  ChevronDown,
  FolderKanban,
  LayoutGrid,
  LogOut,
  Menu,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  UserRound,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";

interface Props {
  userName?: string;
  showUser?: boolean;
  backTo?: string;
  backLabel?: string;
}

export default function AppHeader({ userName, showUser, backTo, backLabel }: Props) {
  const router = useRouter();
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const { lang } = useLang();
  const { user: authUser } = useAuth();
  const zh = lang === "zh";
  const effectiveShowUser = showUser ?? Boolean(authUser);
  const displayName = userName || authUser?.name;

  const nav = [
    { href: "/dashboard", label: lang === "ja" ? "ダッシュボード" : zh ? "仪表盘" : "Dashboard", icon: <LayoutGrid className="w-3.5 h-3.5" /> },
    { href: "/assessments", label: lang === "ja" ? "テストセンター" : zh ? "测评中心" : "Assessments", icon: <LayoutGrid className="w-3.5 h-3.5" /> },
    { href: "/growth", label: lang === "ja" ? "成長" : zh ? "成长" : "Growth", icon: <TrendingUp className="w-3.5 h-3.5" /> },
    { href: "/profile", label: lang === "ja" ? "プロフィール" : zh ? "个人档案" : "Profile", icon: <UserRound className="w-3.5 h-3.5" /> },
  ];

  const secondaryNav = [
    { href: "/plan", label: lang === "ja" ? "マイプラン" : zh ? "我的计划" : "My Plan", icon: <Sparkles className="w-4 h-4" /> },
    { href: "/report/talent", label: lang === "ja" ? "タレント" : zh ? "人才档案" : "Talent profile", icon: <Briefcase className="w-4 h-4" /> },
    { href: "/portfolio", label: lang === "ja" ? "ポートフォリオ" : zh ? "作品集" : "Portfolio", icon: <FolderKanban className="w-4 h-4" /> },
    { href: "/evidence", label: lang === "ja" ? "エビデンス" : zh ? "平台证据" : "Evidence", icon: <ShieldCheck className="w-4 h-4" /> },
  ];

  async function handleLogout() {
    await fetch("/api/logout", { method: "POST" });
    router.push("/");
  }

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--mq-border)] bg-[var(--mq-header-bg)]">
      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link href={effectiveShowUser ? "/dashboard" : "/"} className="-ml-2 flex items-center gap-2.5 rounded-md px-2 py-1.5 transition-colors hover:bg-[var(--mq-surface-muted)]">
            <span className="mq-brand-pop flex h-9 w-9 items-center justify-center rounded-md bg-[var(--mq-primary)] text-[11px] font-bold text-white">
              MQ
            </span>
            <span className="text-[15px] font-semibold text-[var(--mq-text)]">MindQuest</span>
          </Link>
          {backTo && (
            <Link href={backTo} className="mq-nav-link ml-1 whitespace-nowrap">
              <ArrowLeft className="w-3.5 h-3.5" />
              {backLabel || (lang === "ja" ? "戻る" : zh ? "返回" : "Back")}
            </Link>
          )}
        </div>
        {effectiveShowUser && (
          <nav className="hidden lg:flex items-center gap-1" aria-label="Primary navigation">
            {nav.map((item) => (
              <Link key={item.href} href={item.href} className={"mq-nav-link whitespace-nowrap " + (pathname === item.href || pathname.startsWith(item.href + "/") ? "mq-nav-link-active" : "")}>
                {item.icon}
                {item.label}
              </Link>
            ))}
          </nav>
        )}
        <div className="flex items-center gap-1.5 sm:gap-3">
          <span className="lg:hidden">
            <button
              onClick={() => setMenuOpen((v) => !v)}
              className="mq-nav-link"
              aria-label={lang === "ja" ? "ナビゲーション" : zh ? "打开导航" : "Toggle navigation"}
              title={lang === "ja" ? "ナビゲーション" : zh ? "打开导航" : "Toggle navigation"}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </span>
          <ThemeToggle />
          <LangToggle />
          {effectiveShowUser && displayName && (
            <details className="relative hidden lg:block">
              <summary className="mq-nav-link cursor-pointer list-none pr-3">
                <span className="flex h-7 w-7 items-center justify-center rounded-md bg-[var(--mq-surface-muted)] text-[11px] font-semibold text-[var(--mq-text)]">
                  {displayName.slice(0, 1).toUpperCase()}
                </span>
                <span className="max-w-32 truncate text-[var(--mq-text)]">{displayName}</span>
                <ChevronDown className="h-3.5 w-3.5" />
              </summary>
              <div className="absolute right-0 top-[calc(100%+0.5rem)] w-56 rounded-lg border border-[var(--mq-border)] bg-[var(--mq-bg-elevated)] p-1.5 shadow-[0_18px_50px_-24px_rgba(23,32,42,0.35)]">
                {secondaryNav.map((item) => (
                  <Link key={item.href} href={item.href} className="flex items-center gap-2.5 rounded-md px-3 py-2.5 text-sm text-[var(--mq-muted)] hover:bg-[var(--mq-surface-muted)] hover:text-[var(--mq-text)]">
                    {item.icon}
                    {item.label}
                  </Link>
                ))}
              </div>
            </details>
          )}
          {effectiveShowUser ? (
            <span className="hidden lg:inline-flex">
              <button onClick={handleLogout} className="mq-nav-link whitespace-nowrap" aria-label={lang === "ja" ? "ログアウト" : zh ? "退出登录" : "Sign out"}>
                <LogOut className="w-3.5 h-3.5" />
                <span className="hidden xl:inline">{lang === "ja" ? "ログアウト" : zh ? "退出登录" : "Sign out"}</span>
              </button>
            </span>
          ) : (
            <div className="hidden lg:flex items-center gap-2 sm:gap-3">
              <Link href="/evidence" className="mq-nav-link">{lang === "ja" ? "エビデンス" : zh ? "平台证据" : "Evidence"}</Link>
              <Link href="/methodology" className="mq-nav-link">{lang === "ja" ? "方法論と検証" : zh ? "方法论" : "Methodology"}</Link>
              <Link href="/pricing" className="mq-nav-link">{lang === "ja" ? "プラン" : zh ? "定价" : "Pricing"}</Link>
              <Link href="/login" className="mq-nav-link">{lang === "ja" ? "ログイン" : zh ? "登录" : "Sign In"}</Link>
              <Link href="/register" className="mq-primary-btn px-3.5 py-2">
                {lang === "ja" ? "無料で始める" : zh ? "免费开始" : "Get Started"}
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          )}
        </div>
      </div>
      <AnimatePresence initial={false}>
      {menuOpen && (
        <motion.div
          key="mobile-menu"
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.22, ease: "easeOut" }}
          className="lg:hidden overflow-hidden border-t border-[var(--mq-border)] bg-[var(--mq-bg-elevated)] px-4 py-4"
        >
          {effectiveShowUser ? (
            <nav className="grid gap-1.5" aria-label="Mobile navigation">
              {nav.map((item) => (
                <Link key={item.href} href={item.href} onClick={() => setMenuOpen(false)} className={"mq-nav-link " + (pathname === item.href || pathname.startsWith(item.href + "/") ? "mq-nav-link-active" : "")}>
                  {item.icon}
                  {item.label}
                </Link>
              ))}
              <div className="my-2 border-t border-[var(--mq-border)]" />
              {secondaryNav.map((item) => (
                <Link key={item.href} href={item.href} onClick={() => setMenuOpen(false)} className="mq-nav-link">
                  {item.icon}
                  {item.label}
                </Link>
              ))}
              <div className="my-2 border-t border-[var(--mq-border)]" />
              <button
                onClick={() => {
                  setMenuOpen(false);
                  void handleLogout();
                }}
                className="mq-nav-link"
              >
                <LogOut className="w-3.5 h-3.5" />
                {lang === "ja" ? "ログアウト" : zh ? "退出登录" : "Sign out"}
              </button>
            </nav>
          ) : (
            <nav className="grid gap-1.5" aria-label="Mobile navigation">
              <Link href="/login" onClick={() => setMenuOpen(false)} className="mq-nav-link">{lang === "ja" ? "ログイン" : zh ? "登录" : "Sign In"}</Link>
              <Link href="/register" onClick={() => setMenuOpen(false)} className="mq-primary-btn px-3.5 py-2 justify-center">
                {lang === "ja" ? "無料で始める" : zh ? "免费开始" : "Get Started"}
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link href="/evidence" onClick={() => setMenuOpen(false)} className="mq-nav-link">{lang === "ja" ? "エビデンス" : zh ? "平台证据" : "Evidence"}</Link>
              <Link href="/methodology" onClick={() => setMenuOpen(false)} className="mq-nav-link">{lang === "ja" ? "方法論と検証" : zh ? "方法论" : "Methodology"}</Link>
              <Link href="/pricing" onClick={() => setMenuOpen(false)} className="mq-nav-link">{lang === "ja" ? "プラン" : zh ? "定价" : "Pricing"}</Link>
            </nav>
          )}
        </motion.div>
      )}
      </AnimatePresence>
    </header>
  );
}
