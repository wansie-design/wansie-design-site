import { format, parseISO } from "date-fns";
import Link from "next/link";

import { join } from "@/shared/design-system/lib/cn";
import { OutlinedButton } from "@/shared/design-system/outlined-button";

type DateFormatTemplate = "yyyy.MM.dd" | "yyyy-MM-dd";

function dateFormat(isoString: string, template: DateFormatTemplate) {
  const date = parseISO(isoString);
  return format(date, template);
}

export interface TopNewsListProps {
  newsArticles: Array<{ id: string; title: string; publishedAt: string }>;
  className?: string;
}

// TODO: デザイントークンを利用する

export function TopNewsList({ newsArticles, className }: TopNewsListProps) {
  const viewMoreButtonHidden = newsArticles.length <= 3;

  return (
    <div className={className}>
      <ul className="divide-foreground border-t-foreground border-b-foreground divide-y border-t border-b">
        {newsArticles.map((newsArticle) => (
          <li key={newsArticle.id}>
            <Link
              href="/"
              className={join(
                "flex flex-col gap-y-0.5 py-6",
                "sm:flex-row sm:items-center sm:gap-x-5 sm:gap-y-0 sm:px-5 sm:transition-colors sm:hover:bg-gray-100",
              )}
            >
              <time
                className="text-sm"
                dateTime={dateFormat(newsArticle.publishedAt, "yyyy-MM-dd")}
              >
                {dateFormat(newsArticle.publishedAt, "yyyy.MM.dd")}
              </time>
              <div>{newsArticle.title}</div>
            </Link>
          </li>
        ))}
      </ul>
      <div
        className={join(
          "mt-6 flex justify-end",
          viewMoreButtonHidden && "hidden",
        )}
      >
        <OutlinedButton
          as={Link}
          href="/"
          alignType="left"
          rightIcon="arrow-right"
          className="w-[100px]"
        >
          View More
        </OutlinedButton>
      </div>
    </div>
  );
}
