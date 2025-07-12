import { type MicroCMSQueries } from "microcms-js-sdk";
import { z } from "zod/v4";

import { automaticGrantFieldsSchema, client } from "@/lib/microcms";

import { handleError } from "./_common";

export const getCategoriesResponseSchema = z.object({
  contents: z.array(automaticGrantFieldsSchema.extend({ name: z.string() })),
  totalCount: z.number(),
  offset: z.number(),
  limit: z.number(),
});

export type GetCategoriesResponse = z.infer<typeof getCategoriesResponseSchema>;

export async function getCategories(
  queries?: MicroCMSQueries,
): Promise<GetCategoriesResponse | undefined> {
  try {
    const data = await client.getList({
      endpoint: "categories",
      queries,
    });

    return getCategoriesResponseSchema.parse(data);
  } catch (error) {
    handleError(error);

    return undefined;
  }
}
