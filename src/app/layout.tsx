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
import { CookieConsent } from "@/components/cookie-consent";

const geistSans = GeistSans;
const geistMono = GeistMono;
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") || "http://localhost:3005";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "MindQuest - Discover Your Potential",
    template: "%s | MindQuest",
  },
  description: "Personality and ability assessments grounded in established frameworks, with honest reports and personalized growth insights.",
  applicationName: "MindQuest",
  appleWebApp: {
    capable: true,
    title: "MindQuest",
    statusBarStyle: "black-translucent",
  },
  formatDetection: {
    telephone: false,
  },
  keywords: [
    "personality test",
    "cognitive assessment",
    "career assessment",
    "personal growth",
    "AI coach",
    "psychometric report",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "MindQuest",
    title: "MindQuest - Discover Your Potential",
    description: "Six research-based assessments, one actionable growth plan, and a growth coach that remembers your progress.",
  },
  twitter: {
    card: "summary_large_image",
    title: "MindQuest - Discover Your Potential",
    description: "Six research-based assessments, one actionable growth plan, and a growth coach that remembers your progress.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  colorScheme: "dark light",
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#111315" },
    { media: "(prefers-color-scheme: light)", color: "#f4f6f8" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="light" data-scroll-behavior="smooth" suppressHydrationWarning className={`h-full antialiased ${geistSans.variable} ${geistMono.variable}`}>
      <body className="min-h-full flex flex-col">
        <Script
          id="mq-theme-init"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem("${THEME_KEY}");if(t==="light"||t==="dark"){document.documentElement.setAttribute("data-theme",t);document.documentElement.style.colorScheme=t}else{document.documentElement.setAttribute("data-theme","light");document.documentElement.style.colorScheme="light"}}catch(e){}})()`,
          }}
        />
        <SkipLink />
        <Script
          id="mq-structured-data"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebApplication",
              name: "MindQuest",
              url: siteUrl,
              description: "Six research-based assessments, one actionable growth plan, and a growth coach that remembers your progress.",
              applicationCategory: "SelfDevelopmentApplication",
              operatingSystem: "Any",
              offers: {
                "@type": "Offer",
                price: "0",
                priceCurrency: "USD",
              },
            }),
          }}
        />
        <Providers>
          {children}
          <AnalyticsTracker />
          <CookieConsent />
        </Providers>
      </body>
    </html>
  );
}
