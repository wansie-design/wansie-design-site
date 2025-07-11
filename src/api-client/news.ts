import Parser from "rss-parser";
import { z } from "zod/v4";

const parser = new Parser({
  customFields: {
    item: ["media:thumbnail"],
  },
});

export async function getNewsRSSItems() {
  const url = z.url().parse(process.env.NEXT_PUBLIC_NOTE_MAGAZINE_RSS_URL);
  const feed = await parser.parseURL(url);
  return feed.items;
}
