import { type MicroCMSQueries } from "microcms-js-sdk";
import { z } from "zod/v4";

import { automaticGrantFieldsSchema, client } from "@/lib/microcms";

import { handleError } from "./_common";

export const getKeywordsResponseSchema = z.object({
  contents: z.array(automaticGrantFieldsSchema.extend({ name: z.string() })),
  totalCount: z.number(),
  offset: z.number(),
  limit: z.number(),
});

export type GetKeywordsResponse = z.infer<typeof getKeywordsResponseSchema>;

export async function getKeywords(
  queries?: MicroCMSQueries,
): Promise<GetKeywordsResponse | undefined> {
  try {
    const data = await client.getList({
      endpoint: "keywords",
      queries,
    });

    return getKeywordsResponseSchema.parse(data);
  } catch (error) {
    handleError(error);

    return undefined;
  }
}
