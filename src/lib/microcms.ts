import { createClient } from "microcms-js-sdk";
import { z } from "zod/v4";
import { type $ZodType } from "zod/v4/core";

// https://blog.microcms.io/microcms-next15-jamstack-blog
// 5. microcms-js-sdkのインストール

export const client = createClient({
  serviceDomain: z.string().min(1).parse(process.env.MICROCMS_SERVICE_DOMAIN),
  apiKey: z.string().min(1).parse(process.env.MICROCMS_API_KEY),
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

/**
 * 一覧取得レスポンスの作成
 *
 * @see https://document.microcms.io/content-api/get-list-contents#h8a4c320d89
 */
export function createListResponseSchema<
  T extends Readonly<Record<string, $ZodType>>,
>(contentSchema: z.ZodObject<T>) {
  return z.object({
    contents: z.array(contentSchema),
    totalCount: z.number(),
    offset: z.number().optional(),
    limit: z.number().optional(),
  });
}

type NameAndOp = `${string}[${string}]`;

interface FilterOption<T> {
  value: T;
  enabled?: (value: T) => boolean;
}

/**
 * `filters`パラメータを組み立てる。
 *
 * @see https://blog.microcms.io/filters-parameter/
 */
export function buildFilters<T>(
  options: Record<NameAndOp, FilterOption<T>>,
  separator: "[and]" | "[or]",
) {
  const entries = Object.entries(options) as Array<
    [keyof FilterOption<T>, FilterOption<T>]
  >;

  return entries
    .filter(([_, config]) =>
      config.enabled ? config.enabled(config.value) : true,
    )
    .map(([nameAndOp, config]) => `${nameAndOp}${config.value}`)
    .join(separator);
}
