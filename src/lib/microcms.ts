import { createClient } from "microcms-js-sdk";
import { z } from "zod/v4";

// https://blog.microcms.io/microcms-next15-jamstack-blog
// 5. microcms-js-sdkのインストール

export const client = createClient({
  serviceDomain: z.string().parse(process.env.MICROCMS_SERVICE_DOMAIN),
  apiKey: z.string().parse(process.env.MICROCMS_API_KEY),
});
