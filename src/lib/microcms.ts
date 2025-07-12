import { createClient } from "microcms-js-sdk";
import { z } from "zod/v4";

// https://blog.microcms.io/microcms-next15-jamstack-blog
// 5. microcms-js-sdkのインストール

export const client = createClient({
  serviceDomain: z.string().parse(process.env.MICROCMS_SERVICE_DOMAIN),
  apiKey: z.string().parse(process.env.MICROCMS_API_KEY),
});

/**
 * コンテンツに自動付与される値
 *
 * @see https://document.microcms.io/manual/automatic-grant-fields
 */
export const automaticGrantFieldsSchema = z.object({
  id: z.string(),
  createdAt: z.iso.datetime(),
  updatedAt: z.iso.datetime(),
  publishedAt: z.iso.datetime(),
  revisedAt: z.iso.datetime(),
});

/**
 * 画像レスポンス
 *
 * @see https://document.microcms.io/image-api/introduction
 */
export const imageSchema = z.object({
  url: z.url(),
  height: z.number(),
  width: z.number(),
});
