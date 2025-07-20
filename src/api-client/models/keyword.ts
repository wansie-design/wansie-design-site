import z from "zod/v4";

import {
  automaticGrantFieldsSchema,
  createListResponseSchema,
} from "@/lib/microcms";

export const keywordSchema = automaticGrantFieldsSchema.extend({
  name: z.string(),
});

export type Keyword = z.infer<typeof keywordSchema>;

export const getKeywordsResponseSchema =
  createListResponseSchema(keywordSchema);

export type GetKeywordsResponse = z.infer<typeof getKeywordsResponseSchema>;
