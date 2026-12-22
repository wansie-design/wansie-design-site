import type { MetadataRoute } from "next";

import { SITE_URL } from "@/shared/metadata/constant";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/contact/thank-you" },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
