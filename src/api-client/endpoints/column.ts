import { type MicroCMSQueries } from "microcms-js-sdk";

import { client } from "@/lib/microcms";

import { columnSchema, getColumnsResponseSchema } from "../models/column";
import { handleError } from "./_common";

export async function getColumns(queries?: MicroCMSQueries) {
  try {
    const data = await client.getList({ endpoint: "columns", queries });

    return getColumnsResponseSchema.parse(data);
  } catch (error) {
    handleError(error);

    return undefined;
  }
}

export async function getColumn(columnId: string) {
  try {
    const data = await client.getListDetail({
      endpoint: "columns",
      contentId: columnId,
    });

    return columnSchema.parse(data);
  } catch (error) {
    handleError(error);

    return undefined;
  }
}
