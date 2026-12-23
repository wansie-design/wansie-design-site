"use client";

import Link from "next/link";
import { useEffect, useLayoutEffect, useRef, useState } from "react";

import { type Category } from "@/api-client/models/category";

import { pageHref } from "./pagination";

interface Box {
  left: number;
  right: number;
  top: number;
  height: number;
}

// 記事に付いているタグだけを並べる。選んだタグの下へ、黒い面がのびて移る
// （進む側の端が先に動き、後ろの端が遅れて追いかける）。
export function TagFilter({
  tags,
  current,
  onSelect,
}: {
  tags: Category[];
  current?: string;
  onSelect: (id?: string) => void;
}) {
  const listRef = useRef<HTMLUListElement>(null);
  const [previous, setPrevious] = useState(current);
  const [selected, setSelected] = useState(current);
  const [box, setBox] = useState<Box>();
  const [forward, setForward] = useState(true);

  // 戻るボタンなどでURLが変わったら合わせる
  if (previous !== current) {
    setPrevious(current);
    setSelected(current);
  }

  useLayoutEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const measure = () => {
      const el = list.querySelector<HTMLElement>("[data-active]");
      if (!el) return setBox(undefined);
      const next = {
        left: el.offsetLeft,
        right: list.scrollWidth - el.offsetLeft - el.offsetWidth,
        top: el.offsetTop,
        height: el.offsetHeight,
      };
      setBox((old) => {
        if (old) setForward(next.left >= old.left);
        return next;
      });
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(list);
    return () => observer.disconnect();
  }, [selected, tags.length]);

  // スマホで横に並びきらないとき、選んだタグを見える位置へ寄せる
  useEffect(() => {
    const list = listRef.current;
    const el = list?.querySelector<HTMLElement>("[data-active]");
    if (!list || !el) return;
    list.scrollTo({
      left: el.offsetLeft - (list.clientWidth - el.offsetWidth) / 2,
      behavior: "smooth",
    });
  }, [selected]);

  if (tags.length === 0) return null;

  const lead = "0.28s cubic-bezier(0.3, 1.25, 0.5, 1)";
  const trail = "0.5s cubic-bezier(0.4, 1.1, 0.5, 1)";

  return (
    <nav
      aria-label="タグで絞り込む"
      className="mb-10 md:mb-14"
      style={{ viewTransitionName: "column-filter" }}
    >
      <ul
        ref={listRef}
        className="border-foreground/15 relative flex w-fit max-w-full overflow-x-auto border bg-white p-1 [scrollbar-width:none]"
      >
        {box && (
          <li
            aria-hidden="true"
            className="bg-foreground absolute motion-reduce:!transition-none"
            style={{
              ...box,
              transition: `left ${forward ? trail : lead}, right ${forward ? lead : trail}`,
            }}
          />
        )}
        {[{ id: undefined, name: "すべて" }, ...tags].map((tag) => {
          const active = tag.id === selected;
          return (
            <li key={tag.id ?? "all"} className="shrink-0">
              <Link
                href={pageHref(1, tag.id)}
                scroll={false}
                data-active={active || undefined}
                aria-current={active ? "true" : undefined}
                onClick={(event) => {
                  // 別のタブで開く操作は、そのまま
                  if (event.metaKey || event.ctrlKey || event.shiftKey) return;
                  event.preventDefault();
                  setSelected(tag.id);
                  onSelect(tag.id);
                }}
                className={`relative inline-flex h-10 items-center px-4 text-sm font-bold whitespace-nowrap underline-offset-4 transition-colors duration-300 outline-none focus-visible:underline ${
                  active
                    ? `text-background ${box ? "" : "bg-foreground"}`
                    : "hover:bg-foreground/5"
                }`}
              >
                {tag.name}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
