"use client";

import { createContext, useContext, useState, useEffect } from "react";
import { LanguageProvider } from "@/lib/i18n";
import FeedbackHost from "@/components/feedback-host";

interface User { id: string; name: string; email: string; plan?: "free" | "pro"; isTrial?: boolean; trialEndsAt?: string | null; stripeStatus?: string | null; creemStatus?: string | null; }
const AuthContext = createContext<{ user: User | null; loading: boolean }>({ user: null, loading: true });

export function useAuth() { return useContext(AuthContext); }

export function Providers({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    fetch("/api/me").then(r => r.ok ? r.json() : null).then(data => { setUser(data); setLoading(false); }).catch(() => setLoading(false));
  }, []);
  useEffect(() => {
    if (process.env.NODE_ENV !== "production") return;
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js").catch(() => {});
    }
  }, []);
  return (
    <LanguageProvider>
      <AuthContext.Provider value={{ user, loading }}>
        {children}
        <FeedbackHost />
      </AuthContext.Provider>
    </LanguageProvider>
  );
}
