import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const base = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") || "http://localhost:3005";
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: [
        "/api/",
        "/admin/",
        "/dashboard",
        "/growth",
        "/profile",
        "/portfolio",
        "/plan",
        "/goal",
      ],
    },
    sitemap: `${base}/sitemap.xml`,
  };
}
