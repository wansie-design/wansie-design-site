import { z } from "zod/v4";

import {
  automaticGrantFieldsSchema,
  createListResponseSchema,
  imageSchema,
} from "@/lib/microcms";

export const workSchema = automaticGrantFieldsSchema.extend({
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

export type Work = z.infer<typeof workSchema>;

export const getWorksResponseSchema = createListResponseSchema(workSchema);

export type GetWorksResponse = z.infer<typeof getWorksResponseSchema>;

export const getWorkResponseSchema = workSchema;

export type GetWorkResponse = z.infer<typeof getWorkResponseSchema>;
