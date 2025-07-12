import { type MicroCMSQueries } from "microcms-js-sdk";
import { z } from "zod/v4";

import { automaticGrantFieldsSchema, client } from "@/lib/microcms";

export const getWorksResponseSchema = z.object({
  contents: z.array(
    automaticGrantFieldsSchema.extend({
      thumbnail: z
        .object({
          url: z.url(),
          height: z.number(),
          width: z.number(),
        })
        .optional(),
      siteName: z.string(),
      companyName: z.string(),
      companySiteUrl: z.url().optional(),
      heading: z.string().optional(),
      description: z.string().optional(),
      detailImages: z
        .array(
          z.object({
            url: z.url(),
            height: z.number(),
            width: z.number(),
          }),
        )
        .optional(),
      categories: z
        .array(
          automaticGrantFieldsSchema.extend({
            name: z.string(),
          }),
        )
        .optional(),
      keywords: z
        .array(
          automaticGrantFieldsSchema.extend({
            name: z.string(),
          }),
        )
        .optional(),
      creditClient: z.string(),
      creditProducer: z.string().optional(),
      creditArtDirector: z.string().optional(),
      creditDesigner: z.string().optional(),
      creditEngineer: z.string().optional(),
    }),
  ),
  totalCount: z.number(),
  offset: z.number(),
  limit: z.number(),
});

export type GetKeywordsResponse = z.infer<typeof getWorksResponseSchema>;

export async function getWorks(
  queries?: MicroCMSQueries,
): Promise<GetKeywordsResponse | undefined> {
  try {
    const data = await client.get({
      endpoint: "works",
      queries,
    });

    return getWorksResponseSchema.parse(data);
  } catch (error) {
    if (error instanceof Error) {
      if (process.env.NODE_ENV !== "production") {
        console.log(error.message);
      }
    }

    return undefined;
  }
}
