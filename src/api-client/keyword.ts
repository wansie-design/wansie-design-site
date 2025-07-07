import { type MicroCMSQueries } from "microcms-js-sdk";
import { z } from "zod/v4";

import { client } from "@/lib/microcms";

export const getKeywordsResponseSchema = z.object({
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

export type GetKeywordsResponse = z.infer<typeof getKeywordsResponseSchema>;

export async function getKeywords(
  queries?: MicroCMSQueries,
): Promise<GetKeywordsResponse | undefined> {
  try {
    const data = await client.get({
      endpoint: "keywords",
      queries,
    });

    return getKeywordsResponseSchema.parse(data);
  } catch {
    return undefined;
  }
}
