import { z } from "zod/v4";

import { type SearchParamsPropType } from "@/lib/next-js";

import { worksSearchBarSchema } from "../_ui/works-search-bar/schema";

const querySchema = z.object({
  ...worksSearchBarSchema.shape,
  page: z.refine((value) => {
    if (typeof value === "undefined") return true;
    return (
      typeof value === "string" && !Number.isNaN(value) && Number(value) > 0
    );
  }),
});

export type QueryType = z.infer<typeof querySchema>;

export const defaultQuery = {
  page: "1",
  category: "all",
  keyword: undefined,
} as const satisfies QueryType;

export async function parseQuery(
  searchParams: SearchParamsPropType,
): Promise<QueryType> {
  const parsedResult = querySchema.safeParse(await searchParams);
  if (!parsedResult.success) return defaultQuery;

  return parsedResult.data;
}
