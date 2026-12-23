import { z } from "zod/v4";

import {
  automaticGrantFieldsSchema,
  createListResponseSchema,
  imageSchema,
} from "@/lib/microcms";

import { categorySchema } from "./category";

// microCMS の「コラム」（エンドポイント columns）
export const columnSchema = automaticGrantFieldsSchema.extend({
  title: z.string(),
  description: z.string().optional(),
  thumbnail: imageSchema.optional(),
  body: z.string(),
  // タグ（複数コンテンツ参照 → カテゴリ）
  categories: z.array(categorySchema).optional(),
});

export type Column = z.infer<typeof columnSchema>;

export const getColumnsResponseSchema = createListResponseSchema(columnSchema);
