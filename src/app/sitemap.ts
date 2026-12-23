import type { MetadataRoute } from "next";

import { getColumns } from "@/api-client/endpoints/column";
import { getWorks } from "@/api-client/endpoints/work";
import { SITE_URL } from "@/shared/metadata/constant";

const staticPaths = [
  "/",
  "/works",
  "/company",
  "/contact",
  "/privacy-policy",
  "/columns",
];

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const works = await getWorks({ limit: 100 });

  const columns = await getColumns({ limit: 100 });

  return [
    ...staticPaths.map((path) => ({ url: `${SITE_URL}${path}` })),
    ...(works?.contents ?? []).map((work) => ({
      url: `${SITE_URL}/works/${work.id}`,
      lastModified: work.updatedAt,
    })),
    ...(columns?.contents ?? []).map((column) => ({
      url: `${SITE_URL}/columns/${column.id}`,
      lastModified: column.updatedAt,
    })),
  ];
}
