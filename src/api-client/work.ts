import { type MicroCMSQueries } from "microcms-js-sdk";
import { z } from "zod/v4";

import {
  automaticGrantFieldsSchema,
  client,
  imageSchema,
} from "@/lib/microcms";

import { handleError } from "./_common";

export const getWorksResponseSchema = z.object({
  contents: z.array(
    automaticGrantFieldsSchema.extend({
      thumbnail: imageSchema.optional(),
      siteName: z.string(),
      companyName: z.string(),
      companySiteUrl: z.url().optional(),
      heading: z.string().optional(),
      description: z.string().optional(),
      detailImages: z.array(imageSchema).optional(),
      categories: z
        .array(automaticGrantFieldsSchema.extend({ name: z.string() }))
        .optional(),
      keywords: z
        .array(automaticGrantFieldsSchema.extend({ name: z.string() }))
        .optional(),
      credits: z
        .object({
          fieldId: z.string(),
          producer: z.string(),
          artDirector: z.string(),
          designer: z.string(),
          engineer: z.string(),
        })
        .optional(),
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
    const data = await client.getList({
      endpoint: "works",
      queries,
    });

    return getWorksResponseSchema.parse(data);
  } catch (error) {
    handleError(error);

    return undefined;
  }
}

export const getWorkResponseSchema = automaticGrantFieldsSchema.extend({
  thumbnail: imageSchema.optional(),
  siteName: z.string(),
  companyName: z.string(),
  companySiteUrl: z.url().optional(),
  heading: z.string().optional(),
  description: z.string().optional(),
  detailImages: z.array(imageSchema).optional(),
  categories: z
    .array(automaticGrantFieldsSchema.extend({ name: z.string() }))
    .optional(),
  keywords: z
    .array(automaticGrantFieldsSchema.extend({ name: z.string() }))
    .optional(),
  credits: z
    .object({
      fieldId: z.string(),
      producer: z.string(),
      artDirector: z.string(),
      designer: z.string(),
      engineer: z.string(),
    })
    .optional(),
});

export type GetWorkResponse = z.infer<typeof getWorkResponseSchema>;

export async function getWork(
  workId: string,
): Promise<GetKeywordsResponse | undefined> {
  try {
    const data = await client.getListDetail({
      endpoint: "works",
      contentId: workId,
    });

    return getWorksResponseSchema.parse(data);
  } catch (error) {
    handleError(error);

    return undefined;
  }
}
