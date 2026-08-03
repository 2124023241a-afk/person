"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useLang, LangToggle } from "@/lib/i18n";
import { ArrowLeft, ArrowRight, LogOut } from "lucide-react";

interface Props {
  userName?: string;
  showUser?: boolean;
  backTo?: string;
  backLabel?: string;
}

export default function AppHeader({ userName, showUser, backTo, backLabel }: Props) {
  const router = useRouter();
  const { lang } = useLang();
  const zh = lang === "zh";

  async function handleLogout() {
    await fetch("/api/logout", { method: "POST" });
    router.push("/");
  }

  return (
    <header className="sticky top-0 z-10 bg-navy-950/85 backdrop-blur-md border-b border-navy-800/60">
      <div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link href={showUser ? "/dashboard" : "/"} className="flex items-center gap-2.5 group">
            <div className="w-7 h-7 rounded-md bg-indigo-500 flex items-center justify-center text-[10px] font-bold text-white">MQ</div>
            <span className="text-sm font-medium text-slate-300 group-hover:text-slate-200 transition-colors">MindQuest</span>
          </Link>
          {backTo && (
            <Link href={backTo} className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-slate-200 transition-colors ml-2">
              <ArrowLeft className="w-3.5 h-3.5" />
              {backLabel || (zh ? "返回" : "Back")}
            </Link>
          )}
        </div>
        <div className="flex items-center gap-4">
          <LangToggle />
          {showUser && userName && (
            <span className="text-xs text-slate-400">{userName}</span>
          )}
          {showUser ? (
            <button onClick={handleLogout} className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-slate-200 transition-colors">
              <LogOut className="w-3.5 h-3.5" />
              {zh ? "退出登录" : "Sign out"}
            </button>
          ) : (
            <div className="flex items-center gap-3">
              <Link href="/pricing" className="text-xs text-slate-400 hover:text-slate-200 transition-colors">{zh ? "定价" : "Pricing"}</Link>
              <Link href="/login" className="text-xs text-slate-400 hover:text-slate-200 transition-colors">{zh ? "登录" : "Sign In"}</Link>
              <Link href="/register" className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-md bg-indigo-500 text-white hover:bg-indigo-400 transition-colors">
                {zh ? "免费开始" : "Get Started"}
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
