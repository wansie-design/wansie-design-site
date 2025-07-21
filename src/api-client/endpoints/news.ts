import Parser from "rss-parser";

import { NOTE_MAGAZINE_URL } from "@/shared/note";

import { handleError } from "./_common";

const parser = new Parser({
  customFields: {
    item: ["media:thumbnail"],
  },
});

export async function getNewsRSSItems() {
  try {
    const url = `${NOTE_MAGAZINE_URL}/rss`;
    const feed = await parser.parseURL(url);
    return feed.items;
  } catch (error) {
    handleError(error);

    return undefined;
  }
}
