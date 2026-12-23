import { type Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { type CSSProperties } from "react";

import { getColumn, getColumns } from "@/api-client/endpoints/column";
import { WansieLogo } from "@/app/_layouts/header/wansie-logo";
import { ContactBanner } from "@/features/contact-banner";
import { Container } from "@/shared/design-system/container";
import { OGP_IMAGE_PATH, SITE_URL } from "@/shared/metadata/constant";

import { ColumnCard } from "../_ui/column-card";
import { formatDate } from "../format-date";
import { splitBody } from "../split-body";
import styles from "./body.module.css";

interface Props {
  params: Promise<{ columnId: string }>;
}

export const revalidate = 3600;

export function generateStaticParams() {
  return [];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { columnId } = await params;
  const column = await getColumn(columnId);
  if (!column) return {};

  const title = `${column.title}｜WANSIE DESIGN`;
  const description = column.description || undefined;

  return {
    alternates: { canonical: `/columns/${columnId}` },
    title,
    description,
    openGraph: {
      type: "article",
      title,
      description,
      images: column.thumbnail?.url ?? OGP_IMAGE_PATH,
    },
  };
}

const pad = (n: number) => String(n).padStart(2, "0");

export default async function Page({ params }: Props) {
  const { columnId } = await params;
  const column = await getColumn(columnId);
  if (!column) notFound();

  // 前後の記事と、ほかの記事（新しい順）
  const all =
    (await getColumns({ limit: 100, orders: "-publishedAt" }))?.contents ?? [];
  const index = all.findIndex((item) => item.id === column.id);
  const newer = index > 0 ? all[index - 1] : undefined;
  const older = index >= 0 ? all[index + 1] : undefined;
  const others = all.filter((item) => item.id !== column.id).slice(0, 3);

  const { lead, sections } = splitBody(column.body);
  const published = formatDate(column.publishedAt);
  const revised = formatDate(column.revisedAt);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: column.title,
    datePublished: column.publishedAt,
    dateModified: column.revisedAt,
    image: column.thumbnail?.url,
    author: { "@type": "Organization", name: "WANSIE DESIGN", url: SITE_URL },
  };

  return (
    <Container wide className="pt-10 pb-4 md:pt-16 md:pb-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          // 題名などに「</script>」が入っても、途中で閉じないようにする
          __html: JSON.stringify(jsonLd).replaceAll("<", "\\u003c"),
        }}
      />
      {/* 大きな題名と、罫線で区切った情報 → 写真 → 中央の1列の本文 */}
      <article className="mx-auto max-w-[64rem]">
        <Link href="/columns" className="text-xs font-bold tracking-[0.12em]">
          ← COLUMN
        </Link>

        <header className="m-plus border-t-foreground mt-4 border-t pt-8 md:pt-14">
          <h1 className="text-[2rem] leading-[1.3] font-bold tracking-[0.01em] [word-break:auto-phrase] md:text-[clamp(2.75rem,4.6vw,4rem)] md:leading-[1.2]">
            {column.title}
          </h1>
          <dl className="border-foreground/20 mt-8 grid grid-cols-2 border-y text-xs md:mt-14 md:grid-cols-[1fr_1.4fr_1.4fr]">
            <div className="py-4 pr-4">
              <dt className="text-foreground/50 font-bold tracking-[0.12em] uppercase">
                Date
              </dt>
              <dd className="mt-2 tabular-nums">
                <time dateTime={column.publishedAt}>{published}</time>
                {revised !== published && (
                  <span className="text-foreground/60 block">
                    更新 <time dateTime={column.revisedAt}>{revised}</time>
                  </span>
                )}
              </dd>
            </div>
            <div className="border-foreground/20 border-l py-4 pl-4">
              <dt className="text-foreground/50 font-bold tracking-[0.12em] uppercase">
                Writer
              </dt>
              <dd className="mt-2 flex items-center gap-x-2">
                <WansieLogo aria-hidden="true" className="size-6 shrink-0" />
                <span className="font-bold">WANSIE DESIGN</span>
              </dd>
            </div>
            {column.categories && column.categories.length > 0 && (
              <div className="border-foreground/20 col-span-2 border-t py-4 md:col-span-1 md:border-t-0 md:border-l md:pl-4">
                <dt className="text-foreground/50 font-bold tracking-[0.12em] uppercase">
                  Category
                </dt>
                <dd>
                  <ul className="mt-2 flex flex-wrap gap-2">
                    {column.categories.map((tag, i) => (
                      <li
                        key={tag.id}
                        className="m-chip"
                        style={{ "--i": i } as CSSProperties}
                      >
                        <Link
                          href={`/columns?category=${tag.id}`}
                          className="bg-foreground/[0.07] hover:bg-foreground hover:text-background inline-flex h-7 items-center px-3 font-bold transition-colors"
                        >
                          {tag.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
            )}
          </dl>
        </header>

        {column.thumbnail && (
          <Image
            src={column.thumbnail.url}
            alt=""
            width={column.thumbnail.width}
            height={column.thumbnail.height}
            sizes="(min-width: 64rem) 64rem, 100vw"
            priority
            className="mt-8 h-auto w-full md:mt-12"
          />
        )}

        {/* 本文は、社内の人が microCMS で書いたもの */}
        <div
          className={`${styles.body} ${styles.column} mt-10 md:mt-16`}
          dangerouslySetInnerHTML={{ __html: lead }}
        />

        {sections.map((section, i) => (
          <section key={i}>
            <div
              className={`${styles.section} ${styles.column} mt-14 md:mt-20`}
            >
              {/* 読んでいる間は上に残り、下の線で進み具合を示す */}
              <h2 className={styles.bar}>
                {sections.length > 1 && (
                  <span className={styles.number}>{pad(i + 1)}</span>
                )}
                <span dangerouslySetInnerHTML={{ __html: section.title }} />
              </h2>
              <div
                className={`${styles.body} mt-6`}
                dangerouslySetInnerHTML={{ __html: section.html }}
              />
            </div>
            {/* 区切りの最後に置いた画像は、本文より広く見せる */}
            {section.wide && (
              <div
                className={`${styles.wide} m-rise mt-14 md:mt-20`}
                dangerouslySetInnerHTML={{ __html: section.wide }}
              />
            )}
          </section>
        ))}
      </article>

      {(newer || older) && (
        <nav
          aria-label="前後の記事"
          className="border-foreground mx-auto mt-20 grid max-w-[760px] border-y sm:grid-cols-2"
        >
          {[
            { item: older, label: "← 前の記事", align: "" },
            { item: newer, label: "次の記事 →", align: "sm:text-right" },
          ].map(({ item, label, align }) =>
            item ? (
              <Link
                key={label}
                href={`/columns/${item.id}`}
                className={`hover:bg-foreground/5 block px-2 py-5 transition-colors ${align}`}
              >
                <span className="block text-xs font-bold tracking-[0.12em]">
                  {label}
                </span>
                <span className="mt-2 line-clamp-2 block text-sm">
                  {item.title}
                </span>
              </Link>
            ) : (
              <span key={label} className="hidden sm:block" />
            ),
          )}
        </nav>
      )}

      {others.length > 0 && (
        <section className="mt-20 md:mt-32">
          <h2 className="mb-8 text-3xl font-medium tracking-[-0.03em] md:text-5xl">
            More column
          </h2>
          <ul className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((item) => (
              <li key={item.id}>
                <ColumnCard column={item} heading="h3" />
              </li>
            ))}
          </ul>
        </section>
      )}

      <ContactBanner className="mt-20 md:mt-32" />
    </Container>
  );
}
