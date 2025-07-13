import { format, parseISO } from "date-fns";

import { type getNewsRSSItems } from "@/api-client/news";
import { ViewMoreButton } from "@/features/works/view-more-button";
import { cn, join } from "@/shared/design-system/lib/cn";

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
  const viewMoreButtonVisible = newsRSSItems.length > limit;

  const validNewsRSSItems = newsRSSItems.filter(
    (item) => !!item.guid && !!item.link && !!item.isoDate,
  ) as Array<SomeRequired<NewsRSSItem, "guid" | "link" | "isoDate">>;

  return (
    <div className={cn("lg:w-[740px]", className)}>
      <ul className="divide-foreground border-t-foreground border-b-foreground divide-y border-t border-b">
        {validNewsRSSItems
          .slice(0, limit)
          .map(({ guid, link, isoDate, title }) => (
            <li key={guid}>
              <a
                href={link}
                target="_blank"
                rel="noopener noreferrer"
                className={join(
                  "flex flex-col gap-y-0.5 py-6",
                  "sm:hover:bg-gray-light sm:flex-row sm:items-center sm:gap-x-5 sm:gap-y-0 sm:px-5 sm:transition-colors",
                )}
              >
                <time
                  className="text-sm"
                  dateTime={dateFormat(isoDate, "yyyy-MM-dd")}
                >
                  {dateFormat(isoDate, "yyyy.MM.dd")}
                </time>
                <div>{title ?? "-"}</div>
              </a>
            </li>
          ))}
      </ul>
      {viewMoreButtonVisible && (
        <div className="mt-6 flex justify-end">
          <ViewMoreButton
            as="a"
            href={viewMoreHref}
            target="_blank"
            rel="noopener noreferrer"
            rightIcon="arrow-right"
          />
        </div>
      )}
    </div>
  );
}
