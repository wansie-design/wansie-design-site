import { type MicroCMSQueries } from "microcms-js-sdk";

import { client } from "@/lib/microcms";

import {
  type GetCategoriesResponse,
  getCategoriesResponseSchema,
} from "../models/category";
import { handleError } from "./_common";

export async function getCategories(
  queries?: MicroCMSQueries,
): Promise<GetCategoriesResponse | undefined> {
  try {
    const data = await client.getList({
      endpoint: "categories",
      queries,
    });

    return getCategoriesResponseSchema.parse(data);
  } catch (error) {
    handleError(error);

    return undefined;
  }
}
