import Link from "next/link";

import { type ServiceCardItem } from "./service-card";

export interface ServiceArticle {
  title: string;
  href: string;
  date: string;
}

const pad = (n: number) => String(n).padStart(2, "0");

// サービス紹介：6つのサービスを、罫線で区切った「開閉する目次リスト」で見せる。
// 最初は番号とサービス名だけ。開くと、説明・得意分野・関連記事が出る（同時に開くのは1つ）。
// <details> を使うので、JavaScript不要・キーボード操作も可能。閉じていても本文はHTMLに残り、検索にも伝わる。
export function ServiceCards({
  items,
  articles,
}: {
  items: readonly ServiceCardItem[];
  articles?: Record<string, ServiceArticle[]>;
}) {
  return (
    <ul className="border-t-foreground border-t">
      {items.map((item, i) => {
        const list = (articles?.[item.title] ?? []).slice(0, 2);
        return (
          <li key={item.title} className="border-b-foreground m-rise border-b">
            <details name="service-menu" open={i === 0} className="m-acc group">
              <summary className="flex cursor-pointer list-none items-baseline gap-x-4 py-5 outline-offset-4 md:gap-x-6 md:py-7 [&::-webkit-details-marker]:hidden">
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
              </summary>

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
            </details>
          </li>
        );
      })}
    </ul>
  );
}
