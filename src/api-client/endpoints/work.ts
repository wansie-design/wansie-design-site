import { type MicroCMSQueries } from "microcms-js-sdk";

import { client } from "@/lib/microcms";

import {
  type GetWorkResponse,
  getWorkResponseSchema,
  type GetWorksResponse,
  getWorksResponseSchema,
} from "../models/work";
import { handleError } from "./_common";

export async function getWorks(
  queries?: MicroCMSQueries,
): Promise<GetWorksResponse | undefined> {
  try {
    const data = await client.getList({
      endpoint: "works",
      queries,
    });

    return getWorksResponseSchema.parse(data);
  } catch (error) {
    handleError(error);

    return undefined;
  }
}

export async function getWork(
  workId: string,
): Promise<GetWorkResponse | undefined> {
  try {
    const data = await client.getListDetail({
      endpoint: "works",
      contentId: workId,
    });

    return getWorkResponseSchema.parse(data);
  } catch (error) {
    handleError(error);

    return undefined;
  }
}
