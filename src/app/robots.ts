import type { MetadataRoute } from "next";
import { STUDIO_CONFIG } from "@/lib/site-config";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: ["/", "/track"],
      disallow: ["/admin", "/api/"],
    },
    sitemap: `${STUDIO_CONFIG.siteUrl}/sitemap.xml`,
  };
}
