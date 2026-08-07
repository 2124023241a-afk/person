import type { Metadata } from "next";
import type { Viewport } from "next";
import Script from "next/script";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";
import { Providers } from "@/components/providers";
import SkipLink from "@/components/skip-link";
import AnalyticsTracker from "@/components/analytics-tracker";
import { THEME_KEY } from "@/lib/theme-key";

const geistSans = GeistSans;
const geistMono = GeistMono;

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
    <html lang="en" data-theme="dark" data-scroll-behavior="smooth" suppressHydrationWarning className={`h-full antialiased ${geistSans.variable} ${geistMono.variable}`}>
      <body className="min-h-full flex flex-col">
        <Script
          id="mq-theme-init"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem("${THEME_KEY}");if(t==="light"||t==="dark"){document.documentElement.setAttribute("data-theme",t);document.documentElement.style.colorScheme=t}}catch(e){}})()`,
          }}
        />
        <SkipLink />
        <Providers>
          {children}
          <AnalyticsTracker />
        </Providers>
      </body>
    </html>
  );
}
