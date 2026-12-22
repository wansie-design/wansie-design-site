import type { MetadataRoute } from "next";

import { getWorks } from "@/api-client/endpoints/work";
import { SITE_URL } from "@/shared/metadata/constant";

const staticPaths = ["/", "/works", "/company", "/contact", "/privacy-policy"];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const works = await getWorks({ limit: 100 });

  return [
    ...staticPaths.map((path) => ({ url: `${SITE_URL}${path}` })),
    ...(works?.contents ?? []).map((work) => ({
      url: `${SITE_URL}/works/${work.id}`,
      lastModified: work.updatedAt,
    })),
  ];
}
