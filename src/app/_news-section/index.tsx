import { unstable_cache } from "next/cache";

import { getColumns } from "@/api-client/endpoints/column";
import { getNewsRSSItems } from "@/api-client/endpoints/news";
import { IDS } from "@/shared/id";
import { NOTE_MAGAZINE_URL } from "@/shared/note";

import { AnchorLinkOffsetWrap } from "../_ui/anchor-link-offset-wrap";
import { HeadingLv1 } from "../_ui/heading";
import { TopNewsListView } from "./top-news-list-view";

// 記事の題名を最初のHTMLに含める（検索に伝わる）ため、サーバー側で取得する。1時間ごとに取り直す。
const getCachedNews = unstable_cache(
  async () => {
    const items = await getNewsRSSItems();
    // 失敗は保存しない（次の表示で取り直す）
    if (!items) throw new Error("RSS fetch failed");
    return items;
  },
  ["note-news"],
  { revalidate: 3600 },
);

// コラムに書き直した note の記事（コラムのID → note の記事ID）。
// そのコラムが公開されている間は、同じ内容の note 側を News に出さない。
const REWRITTEN_FROM_NOTE: Record<string, string> = {
  "21f-j0e-8j4i": "n90ff1597b169",
  xjay9y59k: "nba500a89011c",
  apb47swfz: "nc4dc92e380e5",
  cy32jdj0v8: "n6b61ab09f7c3",
};

export async function NewsSection() {
  const [noteItems, columns] = await Promise.all([
    getCachedNews().catch(() => undefined),
    getColumns({ limit: 100 }),
  ]);
  // 自社のコラムと note の記事を、新しい順に混ぜる（コラムは、このサイト内で読める）
  const columnItems = (columns?.contents ?? []).map((column) => ({
    guid: column.id,
    link: `/columns/${column.id}`,
    isoDate: column.publishedAt,
    title: column.title,
    "media:thumbnail": column.thumbnail?.url,
  }));
  const rewritten = (columns?.contents ?? []).flatMap(
    (column) => REWRITTEN_FROM_NOTE[column.id] ?? [],
  );
  const externalItems = noteItems?.filter(
    (item) => !rewritten.some((id) => item.link?.includes(`/n/${id}`)),
  );
  const items =
    noteItems || columnItems.length > 0
      ? [...columnItems, ...(externalItems ?? [])].sort(
          (a, b) =>
            new Date(b.isoDate ?? 0).getTime() -
            new Date(a.isoDate ?? 0).getTime(),
        )
      : undefined;

  return (
    <section>
      <AnchorLinkOffsetWrap id={IDS.news}>
        <HeadingLv1 variant="bordered">News</HeadingLv1>
      </AnchorLinkOffsetWrap>
      {items ? (
        <TopNewsListView
          newsRSSItems={items}
          limit={4}
          viewMoreHref={columnItems.length > 0 ? "/columns" : NOTE_MAGAZINE_URL}
          className="mt-10 md:mt-16"
        />
      ) : (
        <p className="typography-body-md border-t-foreground mt-10 border-t pt-10 md:mt-16">
          RSSの取得に失敗しました。
        </p>
      )}
    </section>
  );
}
