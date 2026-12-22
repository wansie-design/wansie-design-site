"use client";

import Link from "next/link";
import { type ReactNode, useEffect, useState } from "react";

import { ViewMore } from "@/features/works/view-more";
import { cn } from "@/shared/design-system/lib/cn";

import {
  WorkCardScrollView,
  type WorkCardScrollViewProps,
} from "./work-card-scroll-view";

export interface WorksShowcaseCategory {
  id: string;
  title: string;
  description: ReactNode;
  viewMoreHref: string;
  items: WorkCardScrollViewProps["items"];
}

const pad = (n: number) => String(n).padStart(2, "0");

// 3つのカテゴリを「大きな見出し＋説明文＋実績カード」で縦に並べる。
// PC幅では左に目次を固定し、いま見ているカテゴリだけを濃く・ブランド色のマーカーで示す。
export function WorksShowcase({
  categories,
}: {
  categories: WorksShowcaseCategory[];
}) {
  const [active, setActive] = useState(categories[0]?.id);

  useEffect(() => {
    const sections = document.querySelectorAll<HTMLElement>("[data-works-cat]");
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const id = e.target.getAttribute("data-works-cat");
          if (e.isIntersecting && id) setActive(id);
        }
      },
      { rootMargin: "-35% 0px -55% 0px" },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  return (
    <div className="lg:grid lg:grid-cols-[15.5rem_1fr] lg:gap-x-12">
      <nav
        aria-label="実績のカテゴリ"
        className="sticky top-[calc(var(--height-header)+2rem)] hidden self-start lg:block"
      >
        <ol className="space-y-4">
          {categories.map((c, i) => {
            const on = active === c.id;
            return (
              <li key={c.id}>
                <a
                  href={`#works-${c.id}`}
                  className={cn(
                    "flex items-baseline gap-x-3 transition-colors duration-300",
                    on
                      ? "text-foreground"
                      : "text-gray-dark hover:text-foreground",
                  )}
                >
                  <span className="shrink-0 text-xs font-bold tracking-[0.12em] whitespace-nowrap">
                    {pad(i + 1)}
                  </span>
                  <span
                    className="leading-snug font-bold"
                    style={
                      on
                        ? {
                            backgroundImage:
                              "linear-gradient(transparent 62%, rgba(0,0,0,0.13) 62%)",
                          }
                        : undefined
                    }
                  >
                    {c.title}
                  </span>
                </a>
              </li>
            );
          })}
        </ol>
      </nav>

      <div className="space-y-20 md:space-y-32">
        {categories.map((c, i) => (
          <section
            key={c.id}
            id={`works-${c.id}`}
            data-works-cat={c.id}
            className="scroll-mt-(--height-header)"
          >
            <div className="flex items-baseline gap-x-3 sm:gap-x-5">
              <span className="text-xs font-bold tracking-[0.12em]">
                {pad(i + 1)}
              </span>
              <h3 className="text-4xl font-medium tracking-[-0.04em] sm:text-5xl md:text-7xl">
                {c.title}
              </h3>
            </div>

            <div className="mt-5 flex flex-col gap-y-5 md:mt-7 md:flex-row md:items-end md:justify-between md:gap-x-10">
              <p className="typography-body-lg leading-[2] text-pretty md:max-w-[52rem]">
                {c.description}
              </p>
              <ViewMore
                arrow="right"
                as={Link}
                href={c.viewMoreHref}
                className="shrink-0 self-start md:self-auto"
              />
            </div>

            <WorkCardScrollView className="mt-8 md:mt-12" items={c.items} />
          </section>
        ))}
      </div>
    </div>
  );
}
