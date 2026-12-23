"use client";

import { useSearchParams } from "next/navigation";
import { useLayoutEffect, useRef } from "react";

import { type Column } from "@/api-client/models/column";

import { ColumnCard } from "./column-card";
import { pageHref, Pagination } from "./pagination";
import { TagFilter } from "./tag-filter";

const PER_PAGE = 9;

export type ColumnSummary = Omit<Column, "body">;

// 絞り込みはブラウザ側で行う。残る記事はすべるように移り、消える記事・増える記事はふわっと入れ替わる
// （View Transitions に対応していないブラウザでは、そのまま切り替わる）。
export function ColumnList({ columns }: { columns: ColumnSummary[] }) {
  const searchParams = useSearchParams();
  const category = searchParams.get("category") || undefined;
  const page = Math.max(1, Math.floor(Number(searchParams.get("page"))) || 1);
  const finish = useRef<() => void>(undefined);

  // 画面が切り替わったことを、View Transition に知らせる
  useLayoutEffect(() => {
    finish.current?.();
    finish.current = undefined;
  }, [category, page]);

  const select = (id: string | undefined) => {
    if (id === category && page === 1) return;
    const change = () => window.history.pushState(null, "", pageHref(1, id));
    if (!document.startViewTransition) return change();
    document.startViewTransition(
      () =>
        new Promise<void>((resolve) => {
          finish.current = resolve;
          change();
        }),
    );
  };

  const tags = [
    ...new Map(
      columns
        .flatMap((column) => column.categories ?? [])
        .map((t) => [t.id, t]),
    ).values(),
  ];
  const filtered = category
    ? columns.filter((column) =>
        column.categories?.some((t) => t.id === category),
      )
    : columns;
  const visible = filtered.slice(PER_PAGE * (page - 1), PER_PAGE * page);

  return (
    <>
      <TagFilter tags={tags} current={category} onSelect={select} />
      {visible.length === 0 ? (
        <p className="typography-body-md border-t-foreground border-t pt-10 text-center">
          記事は準備中です。
        </p>
      ) : (
        <ul
          key={page}
          className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-y-16"
        >
          {visible.map((column) => (
            <li
              key={column.id}
              style={{ viewTransitionName: `column-${column.id}` }}
            >
              <ColumnCard column={column} />
            </li>
          ))}
        </ul>
      )}
      <Pagination
        current={page}
        total={Math.ceil(filtered.length / PER_PAGE)}
        category={category}
      />
    </>
  );
}
