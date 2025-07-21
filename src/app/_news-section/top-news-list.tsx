"use client";

import { cn } from "@/shared/design-system/lib/cn";
import { NOTE_MAGAZINE_URL } from "@/shared/note";

import { TopNewsListView } from "./top-news-list-view";
import { useNewsRSSItems } from "./use-news-rss-items";

export function TopNewsList({ className }: { className?: string }) {
  const { data, error } = useNewsRSSItems();

  if (typeof data === "undefined") {
    return (
      <div
        className={cn(
          "typography-body-md border-t-foreground h-60 w-full border-t pt-10 lg:w-[740px]",
          className,
        )}
      >
        読み込み中...
      </div>
    );
  }

  if (error) {
    return (
      <div
        className={cn(
          "typography-body-md border-t-foreground h-60 w-full border-t pt-10 lg:w-[740px]",
          className,
        )}
      >
        RSSの取得に失敗しました。
      </div>
    );
  }

  return (
    <TopNewsListView
      newsRSSItems={data}
      limit={4}
      viewMoreHref={NOTE_MAGAZINE_URL}
      className={className}
    />
  );
}
