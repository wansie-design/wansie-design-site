import { type MicroCMSQueries } from "microcms-js-sdk";
import { z } from "zod/v4";

import { client } from "@/lib/microcms";

export const getCategoriesResponseSchema = z.object({
  contents: z.array(
    z.object({
      id: z.string(),
      createdAt: z.string(),
      updatedAt: z.string(),
      publishedAt: z.string(),
      revisedAt: z.string(),
      code: z.string(),
      name: z.string(),
    }),
  ),
  totalCount: z.number(),
  offset: z.number(),
  limit: z.number(),
});

export type GetCategoriesResponse = z.infer<typeof getCategoriesResponseSchema>;

export async function getCategories(
  queries?: MicroCMSQueries,
): Promise<GetCategoriesResponse | undefined> {
  try {
    const data = await client.get({
      endpoint: "categories",
      queries,
    });

    return getCategoriesResponseSchema.parse(data);
  } catch {
    return undefined;
  }
}
