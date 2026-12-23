import Link from "next/link";

const itemClassName =
  "inline-flex size-11 items-center justify-center border text-sm font-bold tabular-nums transition-colors";

export function pageHref(page: number, category?: string) {
  const params = new URLSearchParams();
  if (category) params.set("category", category);
  if (page > 1) params.set("page", String(page));
  const query = params.toString();

  return query ? `/columns?${query}` : "/columns";
}

// 表示する番号：最初・最後・現在の前後。間が空くところは null（…）
function pageNumbers(current: number, total: number) {
  const pages = [...new Set([1, current - 1, current, current + 1, total])]
    .filter((page) => page >= 1 && page <= total)
    .sort((a, b) => a - b);

  return pages.flatMap((page, i) =>
    i > 0 && page - pages[i - 1] > 1 ? [null, page] : [page],
  );
}

function Arrow({
  page,
  category,
  label,
  children,
}: {
  page?: number;
  category?: string;
  label: string;
  children: string;
}) {
  if (!page) {
    return (
      <span aria-hidden="true" className={`${itemClassName} opacity-25`}>
        {children}
      </span>
    );
  }

  return (
    <Link
      href={pageHref(page, category)}
      aria-label={label}
      className={`${itemClassName} border-foreground hover:bg-foreground hover:text-background`}
    >
      {children}
    </Link>
  );
}

export function Pagination({
  current,
  total,
  category,
}: {
  current: number;
  total: number;
  category?: string;
}) {
  if (total <= 1) return null;

  return (
    <nav
      aria-label="ページ送り"
      className="border-t-foreground mt-16 flex flex-wrap items-center justify-center gap-2 border-t pt-8 md:mt-24"
    >
      <Arrow
        category={category}
        page={current > 1 ? current - 1 : undefined}
        label="前のページ"
      >
        ←
      </Arrow>
      {pageNumbers(current, total).map((page, i) =>
        page === null ? (
          <span key={`gap-${i}`} aria-hidden="true" className="px-1">
            …
          </span>
        ) : (
          <Link
            key={page}
            href={pageHref(page, category)}
            aria-label={`${page}ページ目`}
            aria-current={page === current ? "page" : undefined}
            className={`${itemClassName} ${
              page === current
                ? "border-foreground bg-foreground text-background"
                : "border-foreground/20 hover:border-foreground"
            }`}
          >
            {page}
          </Link>
        ),
      )}
      <Arrow
        category={category}
        page={current < total ? current + 1 : undefined}
        label="次のページ"
      >
        →
      </Arrow>
    </nav>
  );
}
