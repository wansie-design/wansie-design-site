"use client";

import { useRef, useState } from "react";

import { type getNewsRSSItems } from "@/api-client/endpoints/news";
import { ViewMore } from "@/features/works/view-more";

type SomeRequired<T, K extends keyof T> = Omit<T, K> & Required<Pick<T, K>>;

// ----------------------------------------

// サーバー（UTC）とブラウザで日付がずれないように、日本時間で整える（2026-01-31 の形）
function dateOf(isoString: string) {
  return new Intl.DateTimeFormat("sv-SE", { timeZone: "Asia/Tokyo" }).format(
    new Date(isoString),
  );
}

// サイト内の記事は同じタブで、外部（note）は新しいタブで開く
function externalProps(href: string) {
  return href.startsWith("/")
    ? {}
    : { target: "_blank", rel: "noopener noreferrer" };
}

// ----------------------------------------

export type NewsRSSItem = Exclude<
  Awaited<ReturnType<typeof getNewsRSSItems>>,
  undefined
>[number];

export interface TopNewsListViewProps {
  newsRSSItems: NewsRSSItem[];
  viewMoreHref: string;
  limit: number;
  className?: string;
}

export function TopNewsListView({
  newsRSSItems,
  viewMoreHref,
  limit,
  className,
}: TopNewsListViewProps) {
  const validNewsRSSItems = newsRSSItems.filter(
    (item) => !!item.guid && !!item.link && !!item.isoDate,
  ) as Array<SomeRequired<NewsRSSItem, "guid" | "link" | "isoDate">>;

  // ホバーした記事の、大きなサムネイルを右側に出す（マウスで触れる環境の、広い画面だけ）
  const [active, setActive] = useState<number | null>(null);
  const [top, setTop] = useState(0);
  const listRef = useRef<HTMLUListElement>(null);

  const thumbnailOf = (item: object) =>
    (item as Record<string, unknown>)["media:thumbnail"];

  const show = (index: number, row: HTMLElement) => {
    const list = listRef.current;
    if (!list) return;
    setActive(index);
    setTop(row.offsetTop + row.offsetHeight / 2);
  };

  const items = validNewsRSSItems.slice(0, limit);

  return (
    <div className={className}>
      <ul
        ref={listRef}
        className="border-t-foreground relative border-t"
        onMouseLeave={() => setActive(null)}
      >
        {/* ホバー中の記事のサムネイル。行の高さに合わせて、上下になめらかに動く */}
        <div
          aria-hidden
          className="pointer-events-none absolute right-0 z-10 hidden aspect-[16/10] w-[min(24vw,22rem)] -translate-y-1/2 overflow-hidden transition-[top,opacity] duration-500 ease-out [@media(hover:hover)_and_(min-width:64rem)]:block"
          style={{ top, opacity: active === null ? 0 : 1 }}
        >
          {items.map((item, i) => {
            const src = thumbnailOf(item);
            return typeof src === "string" ? (
              // eslint-disable-next-line @next/next/no-img-element -- noteの画像は外部ドメインなので、通常のimgで表示する
              <img
                key={i}
                src={src}
                alt=""
                className="absolute inset-0 size-full object-cover transition-[opacity,transform] duration-500 ease-out"
                style={{
                  opacity: active === i ? 1 : 0,
                  transform: active === i ? "scale(1)" : "scale(1.06)",
                }}
              />
            ) : null;
          })}
        </div>
        {items.map(({ guid, link, isoDate, title }, index) => (
          <li
            key={guid}
            className="border-b-foreground/25 border-b"
            onMouseEnter={(e) => show(index, e.currentTarget)}
            onFocus={(e) => show(index, e.currentTarget)}
            onBlur={() => setActive(null)}
          >
            <a
              href={link}
              {...externalProps(link)}
              className="group flex flex-col gap-y-1 py-6 outline-current sm:grid sm:grid-cols-[9rem_1fr_auto] sm:items-baseline sm:gap-x-6 md:py-8 lg:grid-cols-[12rem_1fr_auto] lg:[@media(hover:hover)]:pr-[calc(min(24vw,22rem)+2.5rem)]"
            >
              <time
                className="text-foreground/60 text-xs tracking-[0.08em] tabular-nums"
                dateTime={dateOf(isoDate)}
              >
                {dateOf(isoDate).replaceAll("-", ".")}
              </time>
              <div className="transition-transform duration-500 ease-out group-hover:translate-x-1.5 md:text-lg">
                {title ?? "-"}
              </div>
              <span
                aria-hidden="true"
                className="text-foreground/40 group-hover:text-foreground hidden text-sm transition-colors sm:inline"
              >
                ↗
              </span>
            </a>
          </li>
        ))}
      </ul>
      <div className="mt-8 flex justify-end">
        <ViewMore
          as="a"
          href={viewMoreHref}
          {...externalProps(viewMoreHref)}
          arrow="right"
        />
      </div>
    </div>
  );
}
