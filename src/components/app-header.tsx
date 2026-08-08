"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useLang, LangToggle } from "@/lib/i18n";
import ThemeToggle from "@/components/theme-toggle";
import { useAuth } from "@/components/providers";
import { ArrowLeft, ArrowRight, Briefcase, FolderKanban, LayoutGrid, LogOut, Menu, ShieldCheck, Sparkles, TrendingUp, UserRound, X } from "lucide-react";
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
    { href: "/plan", label: lang === "ja" ? "マイプラン" : zh ? "我的计划" : "My Plan", icon: <Sparkles className="w-3.5 h-3.5" /> },
    { href: "/assessments", label: lang === "ja" ? "テストセンター" : zh ? "测评中心" : "Assessments", icon: <LayoutGrid className="w-3.5 h-3.5" /> },
    { href: "/growth", label: lang === "ja" ? "成長" : zh ? "成长" : "Growth", icon: <TrendingUp className="w-3.5 h-3.5" /> },
    { href: "/report/talent", label: lang === "ja" ? "タレント" : zh ? "人才档案" : "Talent", icon: <Briefcase className="w-3.5 h-3.5" /> },
    { href: "/profile", label: lang === "ja" ? "プロフィール" : zh ? "个人档案" : "Profile", icon: <UserRound className="w-3.5 h-3.5" /> },
    { href: "/evidence", label: lang === "ja" ? "エビデンス" : zh ? "平台证据" : "Evidence", icon: <ShieldCheck className="w-3.5 h-3.5" /> },
  ];

  async function handleLogout() {
    await fetch("/api/logout", { method: "POST" });
    router.push("/");
  }

  return (
    <header className="sticky top-0 z-40 bg-navy-950/40 backdrop-blur-[28px] backdrop-saturate-[1.8] border-b border-white/10">
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-indigo-400/50 to-transparent" />
      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link href={effectiveShowUser ? "/dashboard" : "/"} className="flex items-center gap-2.5 group rounded-lg -ml-2 px-2 py-1.5 transition-colors hover:bg-slate-500/10">
            <span className="mq-brand-pop w-9 h-9 rounded-[10px] bg-indigo-500 text-white flex items-center justify-center text-[11px] font-bold shadow-[inset_0_1px_0_rgba(255,255,255,0.2)] transition-transform duration-200 group-hover:scale-105 group-hover:-rotate-2">
              MQ
            </span>
            <span className="text-[15px] font-semibold text-slate-200 group-hover:text-white transition-colors tracking-tight">MindQuest</span>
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
        <div className="flex items-center gap-2 sm:gap-5">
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
            <span className="hidden sm:flex items-center gap-2 text-xs max-w-40">
              <span className="w-6 h-6 rounded-full bg-slate-600 text-white text-[10px] font-bold flex items-center justify-center ring-1 ring-white/15">{displayName.slice(0, 1).toUpperCase()}</span>
              <span className="text-slate-400 truncate">{displayName}</span>
            </span>
          )}
          {effectiveShowUser ? (
            <span className="hidden sm:inline-flex">
              <button onClick={handleLogout} className="mq-nav-link whitespace-nowrap">
                <LogOut className="w-3.5 h-3.5" />
                {lang === "ja" ? "ログアウト" : zh ? "退出登录" : "Sign out"}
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
          className="lg:hidden overflow-hidden border-t border-white/10 bg-navy-950/95 backdrop-blur-xl px-4 py-4"
        >
          {effectiveShowUser ? (
            <nav className="grid gap-1.5" aria-label="Mobile navigation">
              {nav.map((item) => (
                <Link key={item.href} href={item.href} onClick={() => setMenuOpen(false)} className={"mq-nav-link " + (pathname === item.href || pathname.startsWith(item.href + "/") ? "mq-nav-link-active" : "")}>
                  {item.icon}
                  {item.label}
                </Link>
              ))}
              <Link href="/portfolio" onClick={() => setMenuOpen(false)} className="mq-nav-link">
                <FolderKanban className="w-3.5 h-3.5" />
                {lang === "ja" ? "ポートフォリオ" : zh ? "作品集" : "Portfolio"}
              </Link>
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
