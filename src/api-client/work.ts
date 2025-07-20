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
      url: z.url().optional(),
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
          fieldId: z.string().optional(),
          producer: z.string().optional(),
          artDirector: z.string().optional(),
          designer: z.string().optional(),
          engineer: z.string().optional(),
        })
        .optional(),
    }),
  ),
  totalCount: z.number(),
  offset: z.number(),
  limit: z.number(),
});

export type GetWorksResponse = z.infer<typeof getWorksResponseSchema>;

export async function getWorks(
  queries?: MicroCMSQueries,
): Promise<GetWorksResponse | undefined> {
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
  url: z.url().optional(),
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
      fieldId: z.string().optional(),
      producer: z.string().optional(),
      artDirector: z.string().optional(),
      designer: z.string().optional(),
      engineer: z.string().optional(),
    })
    .optional(),
});

export type GetWorkResponse = z.infer<typeof getWorkResponseSchema>;

export async function getWork(
  workId: string,
): Promise<GetWorksResponse | undefined> {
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
