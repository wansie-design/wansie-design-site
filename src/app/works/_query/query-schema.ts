import { z } from "zod/v4";

import { type SearchParamsProp } from "@/lib/next-js";

import { worksSearchBarSchema } from "../_ui/works-search-bar/schema";

function isPositiveIntString(value: unknown): value is `${number}` {
  return typeof value === "string" && /^[1-9]\d*$/.test(value);
}

const querySchema = z.object({
  ...worksSearchBarSchema.shape,
  page: z.refine((value) => {
    if (typeof value === "undefined") return true;
    return isPositiveIntString(value);
  }),
});

export type QueryType = z.infer<typeof querySchema>;

export const defaultQuery = {
  page: "1",
  category: "all",
  keyword: undefined,
} as const satisfies QueryType;

export async function parseQuery(
  searchParams: SearchParamsProp,
): Promise<QueryType> {
  const parsedResult = querySchema.safeParse(await searchParams);
  if (!parsedResult.success) return defaultQuery;

  return parsedResult.data;
}
