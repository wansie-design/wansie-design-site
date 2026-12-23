import Image from "next/image";
import Link from "next/link";
import { type ReactNode } from "react";

import { ViewMore } from "@/features/works/view-more";

export interface WorksShowcaseCategory {
  id: string;
  title: string;
  description: ReactNode;
  viewMoreHref: string;
  imageSrc?: string;
}

const pad = (n: number) => String(n).padStart(2, "0");

// 3つの分野を、大きな写真のカードで並べる（下の Service menu は行の並びなので、形を変える）。
// スマホは横にスワイプ、PCは3列を段違いに置く。
export function WorksShowcase({
  categories,
}: {
  categories: WorksShowcaseCategory[];
}) {
  return (
    <ul className="-mx-4 flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto px-4 pb-4 [scrollbar-width:none] md:mx-0 md:grid md:grid-cols-3 md:items-start md:gap-x-6 md:overflow-visible md:px-0 md:pb-0">
      {categories.map((c, i) => (
        <li
          key={c.id}
          id={`works-${c.id}`}
          data-works-cat={c.id}
          className={`m-rise w-[78%] shrink-0 snap-start scroll-mt-(--height-header) md:w-auto ${
            ["", "md:mt-16", "md:mt-32"][i] ?? ""
          }`}
        >
          <Link href={c.viewMoreHref} className="group block">
            <div
              data-dark
              className="bg-foreground relative aspect-square overflow-hidden text-white"
            >
              {c.imageSrc && (
                <Image
                  src={c.imageSrc}
                  alt=""
                  fill
                  sizes="(min-width: 48rem) 33vw, 78vw"
                  className="object-cover opacity-90 transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                />
              )}
              <div className="absolute inset-0 bg-linear-to-t from-black/75 via-black/10 to-transparent" />
              <span className="absolute top-3 left-4 text-xs font-bold tracking-[0.12em] tabular-nums">
                {pad(i + 1)}
              </span>
              <h3 className="absolute right-4 bottom-4 left-4 text-3xl leading-[1.05] font-medium tracking-[-0.03em] md:text-[clamp(1.75rem,3vw,3rem)]">
                {c.title}
              </h3>
            </div>
          </Link>
          <p className="typography-body-md mt-4">{c.description}</p>
          <ViewMore
            arrow="right"
            as={Link}
            href={c.viewMoreHref}
            className="mt-4"
          />
        </li>
      ))}
    </ul>
  );
}
