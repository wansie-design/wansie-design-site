import Parser from "rss-parser";
import { z } from "zod/v4";

import { handleError } from "./_common";

const parser = new Parser({
  customFields: {
    item: ["media:thumbnail"],
  },
});

export async function getNewsRSSItems() {
  try {
    const url = z.url().parse(process.env.NEXT_PUBLIC_NOTE_MAGAZINE_RSS_URL);
    const feed = await parser.parseURL(url);
    return feed.items;
  } catch (error) {
    handleError(error);

    return undefined;
  }
}
