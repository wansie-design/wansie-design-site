import { type MicroCMSQueries } from "microcms-js-sdk";

import { client } from "@/lib/microcms";

import {
  type GetKeywordsResponse,
  getKeywordsResponseSchema,
} from "../models/keyword";
import { handleError } from "./_common";

export async function getKeywords(
  queries?: MicroCMSQueries,
): Promise<GetKeywordsResponse | undefined> {
  try {
    const data = await client.getList({
      endpoint: "keywords",
      queries,
    });

    return getKeywordsResponseSchema.parse(data);
  } catch (error) {
    handleError(error);

    return undefined;
  }
}
