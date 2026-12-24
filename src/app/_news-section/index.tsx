import { unstable_cache } from "next/cache";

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

// News は note の記事だけを並べる（自社のコラムは、ヘッダーの Column から読む）
export async function NewsSection() {
  const items = await getCachedNews().catch(() => undefined);

  return (
    <section>
      <AnchorLinkOffsetWrap id={IDS.news}>
        <HeadingLv1 variant="bordered">News</HeadingLv1>
      </AnchorLinkOffsetWrap>
      {items ? (
        <TopNewsListView
          newsRSSItems={items}
          limit={4}
          viewMoreHref={NOTE_MAGAZINE_URL}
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
