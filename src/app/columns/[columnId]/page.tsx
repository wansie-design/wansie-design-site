import { type Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { type CSSProperties } from "react";

import { getColumn, getColumns } from "@/api-client/endpoints/column";
import { ContactBanner } from "@/features/contact-banner";
import { Container } from "@/shared/design-system/container";
import { OGP_IMAGE_PATH, SITE_URL } from "@/shared/metadata/constant";

import { ColumnCard } from "../_ui/column-card";
import { formatDate } from "../format-date";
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
      <article className="mx-auto max-w-[760px]">
        <Link href="/columns" className="text-xs font-bold tracking-[0.12em]">
          ← COLUMN
        </Link>
        <header className="border-t-foreground mt-4 border-t pt-6">
          <time
            dateTime={column.publishedAt}
            className="block text-xs font-bold tracking-[0.08em] tabular-nums"
          >
            {formatDate(column.publishedAt)}
          </time>
          {column.categories && column.categories.length > 0 && (
            <ul className="mt-3 flex flex-wrap gap-2">
              {column.categories.map((tag, i) => (
                <li
                  key={tag.id}
                  className="m-chip"
                  style={{ "--i": i } as CSSProperties}
                >
                  <Link
                    href={`/columns?category=${tag.id}`}
                    className="bg-foreground/[0.07] hover:bg-foreground hover:text-background inline-flex h-8 items-center px-3 text-xs font-bold transition-colors"
                  >
                    {tag.name}
                  </Link>
                </li>
              ))}
            </ul>
          )}
          <h1 className="mt-3 text-[1.75rem] leading-snug font-bold tracking-[0.02em] md:text-[2.5rem]">
            {column.title}
          </h1>
        </header>
        {column.thumbnail && (
          <Image
            src={column.thumbnail.url}
            alt=""
            width={column.thumbnail.width}
            height={column.thumbnail.height}
            sizes="(min-width: 48rem) 760px, 100vw"
            priority
            className="mt-8 h-auto w-full"
          />
        )}
        {/* 本文は、社内の人が microCMS で書いたもの */}
        <div
          className={`${styles.body} mt-10`}
          dangerouslySetInnerHTML={{ __html: column.body }}
        />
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
