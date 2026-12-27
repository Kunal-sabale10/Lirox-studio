import type { MetadataRoute } from "next";
import { STUDIO_CONFIG, WORK_PROJECTS } from "@/lib/site-config";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = STUDIO_CONFIG.siteUrl;
  const now = new Date();

  return [
    { url: `${base}/`, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${base}/track`, lastModified: now, changeFrequency: "monthly", priority: 0.5 },
    ...WORK_PROJECTS.map((project) => ({
      url: `${base}/work/${project.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
