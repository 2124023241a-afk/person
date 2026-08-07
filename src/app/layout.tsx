import type { Metadata } from "next";
import type { Viewport } from "next";
import Script from "next/script";
import "./globals.css";
import { Providers } from "@/components/providers";
import SkipLink from "@/components/skip-link";
import { THEME_KEY } from "@/lib/theme-key";

export const metadata: Metadata = {
  title: "MindQuest - Discover Your Potential",
  description: "Scientifically-grounded personality and intelligence assessments with personalized growth insights.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0d0e12",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        <Script
          id="mq-theme-init"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem("${THEME_KEY}");if(t==="light"||t==="dark"){document.documentElement.setAttribute("data-theme",t);document.documentElement.style.colorScheme=t}}catch(e){}})()`,
          }}
        />
        <SkipLink />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
