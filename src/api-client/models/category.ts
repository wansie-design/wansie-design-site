import z from "zod/v4";

import {
  automaticGrantFieldsSchema,
  createListResponseSchema,
} from "@/lib/microcms";

export const categorySchema = automaticGrantFieldsSchema.extend({
  name: z.string(),
});

export type Category = z.infer<typeof categorySchema>;

export const getCategoriesResponseSchema =
  createListResponseSchema(categorySchema);

export type GetCategoriesResponse = z.infer<typeof getCategoriesResponseSchema>;
