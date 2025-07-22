import { z } from "zod/v4";

import { type SearchParamsProp } from "@/lib/next-js";

import {
  createWorksSearchBarSchema,
  type WorksSearchBarSchemaInputs,
} from "../_ui/works-search-bar/schema";

function isPositiveIntString(value: unknown): value is `${number}` {
  return typeof value === "string" && /^[1-9]\d*$/.test(value);
}

function createQuerySchema(schemaInputs: WorksSearchBarSchemaInputs) {
  const worksSearchBarSchema = createWorksSearchBarSchema(schemaInputs);

  return z.object({
    ...worksSearchBarSchema.shape,
    page: z
      .string()
      .optional()
      .refine((value) => {
        if (typeof value === "undefined") return true;
        return isPositiveIntString(value);
      }),
  });
}

export type QueryType = z.infer<ReturnType<typeof createQuerySchema>>;

export const defaultQuery = {
  page: "1",
  category: "all",
  keyword: undefined,
} as const satisfies QueryType;

export async function parseQuery(
  searchParams: SearchParamsProp,
  schemaInputs: WorksSearchBarSchemaInputs,
): Promise<QueryType> {
  const querySchema = createQuerySchema(schemaInputs);

  const parsedResult = querySchema.safeParse(await searchParams);
  if (!parsedResult.success) return defaultQuery;

  return parsedResult.data;
}
