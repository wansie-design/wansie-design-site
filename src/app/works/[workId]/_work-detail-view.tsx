import Image from "next/image";
import Link from "next/link";

import { type Work } from "@/api-client/models/work";
import { ContactBanner } from "@/features/contact-banner";
import { WorkTag } from "@/features/works/work-tag";
import { yearOf } from "@/features/works/work-tile";
import { Container } from "@/shared/design-system/container";
import { GridBackdrop } from "@/shared/design-system/grid-backdrop";
import { TextLink } from "@/shared/design-system/text-link";

import { RelatedWorks } from "./_related-works";

const labelClassName =
  "text-foreground/50 pt-0.5 text-[0.6875rem] font-bold tracking-[0.14em] uppercase";

// 情報表の1行：左に項目名、右に内容。行ごとに細い罫線で区切る。
function InfoRow({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="border-b-foreground/15 grid grid-cols-[5.5rem_1fr] gap-x-4 border-b py-4 text-sm">
      <dt className={labelClassName}>{label}</dt>
      <dd>{children}</dd>
    </div>
  );
}

// 実績の詳細：上に大きなタイトル。その下を2つの列に分け、左は「情報の表」（スクロールしても追従する）、右は画像と文章。
export function WorkDetailView({ work }: { work: Work }) {
  const credits = [
    ["Producer", work.credits.producer],
    ["Art Director", work.credits.artDirector],
    ["Designer", work.credits.designer],
    ["Engineer", work.credits.engineer],
  ].filter((credit): credit is [string, string] => !!credit[1]);

  return (
    <div className="relative bg-white">
      <GridBackdrop />

      <Container wide className="relative pt-10 md:pt-16">
        <Link
          href="/works"
          className={`${labelClassName} hover:text-foreground transition-colors`}
        >
          ← Works
        </Link>
        <p className="text-foreground/60 mt-8 text-sm tracking-[0.08em] md:mt-12">
          {work.companyName}
        </p>
        <h1 className="m-rise mt-3 max-w-[26ch] text-[clamp(2rem,5.4vw,5.75rem)] leading-[1.1] font-medium tracking-[-0.04em]">
          {work.siteName}
        </h1>

        <div className="border-t-foreground mt-10 md:mt-16 lg:grid lg:grid-cols-12 lg:gap-x-10">
          {/* 左：情報の表（広い画面では、スクロールしても追従する） */}
          <aside className="lg:col-span-3">
            <div className="lg:sticky lg:top-[calc(var(--height-header)+2rem)]">
              <dl className="border-t-foreground/15 border-t lg:border-t-0">
                <InfoRow label="Year">
                  <span className="tabular-nums">
                    {yearOf(work.publishedAt)}
                  </span>
                </InfoRow>
                {work.categories.length > 0 && (
                  <InfoRow label="Category">
                    <span className="flex flex-wrap gap-1.5">
                      {work.categories.map((category) => (
                        <WorkTag
                          href={`/works?category=${category.id}`}
                          key={category.id}
                          variant="category"
                        >
                          {category.name}
                        </WorkTag>
                      ))}
                    </span>
                  </InfoRow>
                )}
                {work.keywords.length > 0 && (
                  <InfoRow label="Keyword">
                    <span className="flex flex-wrap gap-1.5">
                      {work.keywords.map((keyword) => (
                        <WorkTag
                          href={`/works?keyword=${keyword.id}`}
                          key={keyword.id}
                          variant="keyword"
                        >
                          {keyword.name}
                        </WorkTag>
                      ))}
                    </span>
                  </InfoRow>
                )}
                {credits.map(([label, value]) => (
                  <InfoRow key={label} label={label}>
                    {value}
                  </InfoRow>
                ))}
                {work.url && (
                  <InfoRow label="Website">
                    <TextLink
                      externalIcon
                      target="_blank"
                      rel="noopener noreferrer"
                      href={work.url}
                      className="text-sm font-medium break-all"
                    >
                      {work.url}
                    </TextLink>
                  </InfoRow>
                )}
              </dl>
            </div>
          </aside>

          {/* 右：大きな画像 → 見出しと紹介文 → 詳細画像 */}
          <div className="mt-10 lg:col-span-9 lg:mt-0 lg:pt-6">
            {work.thumbnail && (
              <Image
                priority
                className="block h-auto w-full"
                src={work.thumbnail.url}
                alt={`${work.companyName}のサムネイル`}
                width={work.thumbnail.width}
                height={work.thumbnail.height}
                sizes="(min-width: 64rem) 70vw, 100vw"
              />
            )}

            {(work.heading || work.description) && (
              <div className="mt-12 max-w-[40rem] md:mt-20">
                {work.heading && (
                  <p className="text-xl leading-relaxed tracking-[0.04em] sm:text-2xl">
                    {work.heading}
                  </p>
                )}
                {work.description && (
                  <p className="typography-body-md mt-6 whitespace-pre-line md:mt-8">
                    {work.description.trim()}
                  </p>
                )}
              </div>
            )}

            {work.detailImages.length > 0 && (
              <div className="mt-12 flex flex-col gap-y-6 md:mt-20 md:gap-y-10">
                {work.detailImages.map((image, index) => (
                  <Image
                    key={index}
                    className="block h-auto w-full"
                    src={image.url}
                    alt={`${work.companyName}のサムネイル`}
                    width={image.width}
                    height={image.height}
                    sizes="(min-width: 64rem) 70vw, 100vw"
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </Container>

      {work.relatedWorks.length > 0 && (
        <RelatedWorks
          relatedWorks={work.relatedWorks}
          className="relative mt-24 md:mt-40"
        />
      )}

      <Container wide className="relative pt-24 pb-10 md:pt-40 md:pb-16">
        <ContactBanner />
      </Container>
    </div>
  );
}
