import Image from "next/image";
import Link from "next/link";

import { type Column } from "@/api-client/models/column";

import { formatDate } from "../format-date";

export function ColumnCard({
  column,
  heading: Heading = "h2",
}: {
  column: Omit<Column, "body">;
  heading?: "h2" | "h3";
}) {
  return (
    <Link
      href={`/columns/${column.id}`}
      className="group border-t-foreground flex h-full flex-col border-t pt-3"
    >
      <time
        dateTime={column.publishedAt}
        className="text-xs font-bold tracking-[0.08em] tabular-nums"
      >
        {formatDate(column.publishedAt)}
      </time>
      <div className="bg-foreground/5 relative mt-3 aspect-[16/10] overflow-hidden">
        {column.thumbnail && (
          <Image
            src={column.thumbnail.url}
            alt=""
            fill
            sizes="(min-width: 64rem) 33vw, (min-width: 40rem) 50vw, 100vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          />
        )}
      </div>
      {column.categories && column.categories.length > 0 && (
        <ul className="mt-4 -mb-1 flex flex-wrap gap-1.5">
          {column.categories.map((tag) => (
            <li
              key={tag.id}
              className="bg-foreground/[0.07] inline-flex h-6 items-center px-2 text-[0.6875rem] font-bold"
            >
              {tag.name}
            </li>
          ))}
        </ul>
      )}
      <Heading className="mt-4 text-lg leading-snug font-bold tracking-[0.02em]">
        {column.title}
      </Heading>
      {column.description && (
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed opacity-70">
          {column.description}
        </p>
      )}
      <span className="mt-auto inline-flex items-center gap-2 pt-4 text-xs font-bold tracking-[0.12em]">
        READ
        <span
          aria-hidden="true"
          className="transition-transform duration-300 group-hover:translate-x-1"
        >
          →
        </span>
      </span>
    </Link>
  );
}
