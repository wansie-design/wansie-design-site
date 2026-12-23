"use client";

import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";

import { type ServiceCardItem } from "./service-card";

export interface ServiceArticle {
  title: string;
  href: string;
  date: string;
}

const pad = (n: number) => String(n).padStart(2, "0");

// スマホ・タブレットの幅（globals.css の .m-acc の指定と同じ値）
const NARROW = "(max-width: 63.99rem)";

function subscribeNarrow(onChange: () => void) {
  const query = window.matchMedia(NARROW);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

// サービス紹介：6つのサービスを、罫線で区切った「開閉する目次リスト」で見せる。
// 最初は番号とサービス名だけ。開くと、説明・得意分野・関連記事が出る（同時に開くのは1つ）。
// スクロールして画面の中央に来た項目が自動で開く（マウスの端末は1つだけ、指の端末は開いたまま残る）。
// クリック（キーボード）でも開閉でき、操作した直後は自動の切り替えを止める。
// 見出しはボタンなので、キーボード操作も可能。
// 幅の狭い画面では、最初から全部開いていて、押すと1つずつ閉じられる（自動の開閉はしない）。
export function ServiceCards({
  items,
  articles,
}: {
  items: readonly ServiceCardItem[];
  articles?: Record<string, ServiceArticle[]>;
}) {
  const [open, setOpen] = useState<number[]>([0]);
  const itemRefs = useRef<Array<HTMLLIElement | null>>([]);
  const lockUntil = useRef(0);
  const closedByUser = useRef(new Set<number>());
  const narrow = useSyncExternalStore(
    subscribeNarrow,
    () => window.matchMedia(NARROW).matches,
    () => false,
  );
  const [closed, setClosed] = useState<number[]>([]);
  const isOpen = (i: number) =>
    narrow ? !closed.includes(i) : open.includes(i);

  // 画面の中央の線が重なっている項目を、開く
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (narrow) return;
    const fine = window.matchMedia(
      "(hover: hover) and (pointer: fine)",
    ).matches;
    let frame = 0;
    const update = () => {
      frame = 0;
      if (performance.now() < lockUntil.current) return;
      const center = window.innerHeight / 2;
      const index = itemRefs.current.findIndex((el) => {
        if (!el) return false;
        const rect = el.getBoundingClientRect();
        return rect.top <= center && rect.bottom > center;
      });
      if (index < 0) return;
      if (fine) return setOpen([index]);
      // 指で操作する端末：開いたものは閉じない（上が閉じて画面が飛ぶのを防ぐ）。自分で閉じたものは開き直さない
      if (closedByUser.current.has(index)) return;
      setOpen((current) =>
        current.includes(index) ? current : [...current, index],
      );
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [narrow]);

  const toggle = (i: number) => {
    if (narrow) {
      return setClosed((current) =>
        current.includes(i) ? current.filter((n) => n !== i) : [...current, i],
      );
    }
    // 自分で操作した直後は、自動の切り替えを止める（勝手に閉じて、見ているものが動くのを防ぐ）
    lockUntil.current = performance.now() + 2500;
    // 押した項目だけを開閉する。指で操作する端末では、ほかの項目は閉じない（上が閉じて画面が飛ぶのを防ぐ）
    const fine = window.matchMedia(
      "(hover: hover) and (pointer: fine)",
    ).matches;
    if (open.includes(i)) closedByUser.current.add(i);
    else closedByUser.current.delete(i);
    setOpen((current) => {
      if (current.includes(i)) return current.filter((n) => n !== i);
      return fine ? [i] : [...current, i];
    });
  };

  return (
    <ul className="border-t-foreground border-t">
      {items.map((item, i) => {
        const list = (articles?.[item.title] ?? []).slice(0, 2);
        return (
          <li
            key={item.title}
            ref={(el) => {
              itemRefs.current[i] = el;
            }}
            className="border-b-foreground m-rise scroll-mt-(--height-header) border-b"
          >
            <div
              className="m-acc m-acc-wide group"
              data-open={isOpen(i) || undefined}
              data-closed={closed.includes(i) || undefined}
            >
              <button
                type="button"
                aria-expanded={isOpen(i)}
                aria-controls={`service-panel-${i}`}
                onClick={() => toggle(i)}
                className="flex w-full cursor-pointer items-baseline gap-x-4 py-5 text-left outline-offset-4 md:gap-x-6 md:py-7"
              >
                <span className="w-8 shrink-0 text-xs font-bold tracking-[0.12em] md:w-16">
                  {pad(i + 1)}
                </span>
                <span className="text-4xl leading-none font-medium tracking-[-0.04em] transition-transform duration-500 ease-out group-hover:translate-x-2 md:text-6xl lg:text-7xl">
                  {item.title}
                </span>
                <span
                  aria-hidden
                  className="m-acc-icon ml-auto size-5 shrink-0 self-center md:size-6"
                />
              </button>

              {/* 閉じていても本文はHTMLに残り、検索にも伝わる */}
              <div id={`service-panel-${i}`} className="m-acc-panel">
                <div>
                  <div className="pb-10 md:grid md:grid-cols-12 md:gap-x-6 md:pb-14">
                    <div className="md:col-span-5 md:col-start-3">
                      <p className="typography-body-md">{item.description}</p>
                      <ul className="mt-5 flex flex-wrap gap-1.5">
                        {item.listItems.map((li) => (
                          <li
                            key={li}
                            className="border-foreground border px-2.5 py-0.5 text-xs font-bold tracking-[0.04em]"
                          >
                            {li}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-10 md:col-span-5 md:col-start-8 md:mt-0">
                      <p className="text-xs font-bold tracking-[0.12em] uppercase">
                        {list.length > 0 ? "Related articles" : "Contact"}
                      </p>
                      {list.length > 0 ? (
                        <ul className="border-t-foreground mt-2 border-t">
                          {list.map((a) => (
                            <li
                              key={a.title}
                              className="border-b-gray-natural border-b"
                            >
                              <Link
                                href={a.href}
                                className="group/a flex items-baseline justify-between gap-x-3 py-2.5 text-sm"
                              >
                                <span className="leading-snug font-bold transition-transform duration-300 group-hover/a:translate-x-1">
                                  {a.title}
                                </span>
                                <span className="shrink-0 pr-1 text-xs">
                                  {a.date}
                                </span>
                              </Link>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <Link
                          href="/contact"
                          className="border-b-foreground mt-2 inline-flex items-center gap-x-2 border-b pb-0.5 text-sm font-bold"
                        >
                          {`${item.title}について相談する`}
                          <span aria-hidden>→</span>
                        </Link>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
