import type { MetadataRoute } from "next";
import { ASSESSMENT_SLUGS } from "@/lib/assessment-catalog";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") || "http://localhost:3005";
  const paths = [
    "/",
    "/assessments",
    "/assessments/guide",
    "/methodology",
    "/evidence",
    "/pricing",
    "/enterprise",
    "/enterprise/preview",
    "/enterprise/team",
    "/report/preview",
    "/privacy",
    "/terms",
    "/data",
  ];
  const guideUrls = ASSESSMENT_SLUGS.map((slug) => ({
    url: `${base}/assessments/${slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));
  return [
    ...paths.map((path) => ({
    url: `${base}${path}`,
    lastModified: new Date(),
    changeFrequency: path === "/" ? ("weekly" as const) : ("monthly" as const),
    priority: path === "/" ? 1 : path.startsWith("/report") || path.startsWith("/methodology") ? 0.8 : 0.6,
    })),
    ...guideUrls,
  ];
}
