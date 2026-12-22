import Image from "next/image";
import Link from "next/link";

import { type Work } from "@/api-client/models/work";
import { ContactBanner } from "@/features/contact-banner";
import { WorkTag } from "@/features/works/work-tag";
import { yearOf } from "@/features/works/work-tile";
import { Container } from "@/shared/design-system/container";
import { TextLink } from "@/shared/design-system/text-link";

import { RelatedWorks } from "./_related-works";

export function WorkDetailView({ work }: { work: Work }) {
  const credits = [
    ["Producer", work.credits.producer],
    ["Art Director", work.credits.artDirector],
    ["Designer", work.credits.designer],
    ["Engineer", work.credits.engineer],
  ].filter((credit): credit is [string, string] => !!credit[1]);

  const labelClassName =
    "text-foreground/50 text-[0.6875rem] font-bold tracking-[0.14em] uppercase";

  return (
    <div className="bg-white">
      {/* 画面の幅いっぱいの大きな画像 */}
      {work.thumbnail && (
        <Image
          priority
          className="block h-auto max-h-[85svh] w-full object-cover object-top"
          src={work.thumbnail.url}
          alt={`${work.companyName}のサムネイル`}
          width={work.thumbnail.width}
          height={work.thumbnail.height}
          sizes="100vw"
        />
      )}

      <Container wide className="pt-6 md:pt-8">
        <div className="border-t-foreground border-t pt-3 md:pt-4 lg:grid lg:grid-cols-12 lg:gap-x-6">
          <div className="lg:col-span-7">
            <Link
              href="/works"
              className={`${labelClassName} hover:text-foreground transition-colors`}
            >
              ← Works
            </Link>
            <h1 className="m-rise mt-5 text-[clamp(2.5rem,7.5vw,8rem)] leading-[0.95] font-medium tracking-[-0.05em] md:mt-8">
              {work.siteName}
            </h1>
          </div>

          {/* 右：小さな情報（会社・公開年・カテゴリ・キーワード・URL・クレジット） */}
          <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-6 text-sm lg:col-span-5 lg:mt-9">
            <div>
              <dt className={labelClassName}>Client</dt>
              <dd className="mt-1.5">{work.companyName}</dd>
            </div>
            <div>
              <dt className={labelClassName}>Year</dt>
              <dd className="mt-1.5 tabular-nums">
                {yearOf(work.publishedAt)}
              </dd>
            </div>
            {work.categories.length > 0 && (
              <div className="col-span-2">
                <dt className={labelClassName}>Category</dt>
                <dd className="mt-2 flex flex-wrap gap-1.5">
                  {work.categories.map((category) => (
                    <WorkTag
                      href={`/works?category=${category.id}`}
                      key={category.id}
                      variant="category"
                    >
                      {category.name}
                    </WorkTag>
                  ))}
                </dd>
              </div>
            )}
            {work.keywords.length > 0 && (
              <div className="col-span-2">
                <dt className={labelClassName}>Keyword</dt>
                <dd className="mt-2 flex flex-wrap gap-1.5">
                  {work.keywords.map((keyword) => (
                    <WorkTag
                      href={`/works?keyword=${keyword.id}`}
                      key={keyword.id}
                      variant="keyword"
                    >
                      {keyword.name}
                    </WorkTag>
                  ))}
                </dd>
              </div>
            )}
            {work.url && (
              <div className="col-span-2">
                <dt className={labelClassName}>Website</dt>
                <dd className="mt-1.5">
                  <TextLink
                    externalIcon
                    target="_blank"
                    rel="noopener noreferrer"
                    href={work.url}
                    className="text-sm font-medium break-all"
                  >
                    {work.url}
                  </TextLink>
                </dd>
              </div>
            )}
            {credits.map(([label, value]) => (
              <div key={label}>
                <dt className={labelClassName}>{label}</dt>
                <dd className="mt-1.5">{value}</dd>
              </div>
            ))}
          </dl>
        </div>

        {(work.heading || work.description) && (
          <div className="border-t-foreground/25 mt-14 border-t pt-8 md:mt-24 lg:grid lg:grid-cols-12 lg:gap-x-6">
            {work.heading && (
              <p className="text-xl leading-relaxed tracking-[0.04em] sm:text-2xl lg:col-span-7">
                {work.heading}
              </p>
            )}
            {work.description && (
              <p className="typography-body-md mt-6 max-w-[34rem] whitespace-pre-line lg:col-span-5 lg:mt-1">
                {work.description.trim()}
              </p>
            )}
          </div>
        )}

        {work.detailImages.length > 0 && (
          <div className="mt-14 flex flex-col gap-y-6 md:mt-24 md:gap-y-10">
            {work.detailImages.map((image, index) => (
              <Image
                key={index}
                className="block h-auto w-full"
                src={image.url}
                alt={`${work.companyName}のサムネイル`}
                width={image.width}
                height={image.height}
              />
            ))}
          </div>
        )}
      </Container>

      {work.relatedWorks.length > 0 && (
        <RelatedWorks
          relatedWorks={work.relatedWorks}
          className="mt-24 md:mt-40"
        />
      )}

      <Container wide className="pt-24 pb-20 md:pt-40 md:pb-32">
        <ContactBanner />
      </Container>
    </div>
  );
}
