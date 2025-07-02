import Parser from "rss-parser";
import z from "zod/v4";

const parser = new Parser({
  customFields: {
    item: ["media:thumbnail"],
  },
});

const schema = z.array(
  z.object({
    guid: z.string(),
    title: z.string(),
    link: z.string(),
    pubDate: z.string(),
  }),
);

export async function getNoteExampleRSS({ limit }: { limit: number }) {
  const feed = await parser.parseURL(
    "https://note.com/kind_seal2488/m/m0205f07dde2f/rss",
  );

  const articles = feed.items
    .map((item) => ({
      guid: item.guid,
      title: item.title,
      link: item.link,
      pubDate: item.pubDate,
    }))
    .reverse()
    .slice(0, limit);

  // 各フィールドがundefinedの可能性がある型定義なので、
  // 念のためZodでnot undefinedを保証させる

  const parseResult = schema.safeParse(articles);
  if (!parseResult.success) return undefined;

  return parseResult.data;
}
