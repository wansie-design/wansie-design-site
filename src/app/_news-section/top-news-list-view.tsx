import { format, parseISO } from "date-fns";

import { type getNewsRSSItems } from "@/api-client/endpoints/news";
import { ViewMore } from "@/features/works/view-more";

type SomeRequired<T, K extends keyof T> = Omit<T, K> & Required<Pick<T, K>>;

// ----------------------------------------

type DateFormatTemplate = "yyyy.MM.dd" | "yyyy-MM-dd";

function dateFormat(isoString: string, template: DateFormatTemplate) {
  const date = parseISO(isoString);
  return format(date, template);
}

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

  return (
    <div className={className}>
      <ul className="border-t-foreground border-t">
        {validNewsRSSItems
          .slice(0, limit)
          .map(({ guid, link, isoDate, title }) => (
            <li key={guid} className="border-b-foreground/25 border-b">
              <a
                href={link}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col gap-y-1 py-6 outline-current sm:grid sm:grid-cols-[9rem_1fr_auto] sm:items-baseline sm:gap-x-6 md:py-8 lg:grid-cols-[12rem_1fr_auto]"
              >
                <time
                  className="text-foreground/60 text-xs tracking-[0.08em] tabular-nums"
                  dateTime={dateFormat(isoDate, "yyyy-MM-dd")}
                >
                  {dateFormat(isoDate, "yyyy.MM.dd")}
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
          target="_blank"
          rel="noopener noreferrer"
          arrow="right"
        />
      </div>
    </div>
  );
}
