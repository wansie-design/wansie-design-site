import { type Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";

import { getWork, getWorks } from "@/api-client/endpoints/work";
import { ContactBanner } from "@/features/contact-banner";
import { WorkTag } from "@/features/works/work-tag";
import { WorkTagGroup } from "@/features/works/work-tag-group";
import { WorkTagGroupsAlign } from "@/features/works/work-tag-groups-align";
import { Container } from "@/shared/design-system/container";
import { TextLink } from "@/shared/design-system/text-link";
import { OGP_IMAGE_PATH } from "@/shared/metadata/constant";

import { Credit } from "./_credit";
import { RelatedWorks } from "./_related-works";

function truncate(text: string, maxLength: number) {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength) + "...";
}

interface Props {
  params: Promise<{ workId: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { workId } = await params;

  const work = await getWork(workId);
  if (!work) return {};

  const title = `${work.siteName} | WANSIE DESIGN`;
  const description = work.description
    ? truncate(work.description, 90)
    : undefined;
  const ogpImagePath = work.thumbnail ? work.thumbnail.url : OGP_IMAGE_PATH;

  return {
    title,
    description,
    openGraph: {
      type: "article",
      title,
      description,
      images: ogpImagePath,
    },
  };
}

export async function generateStaticParams(): Promise<
  Array<{ workId: string }>
> {
  const worksResponse = await getWorks();
  if (!worksResponse) return [];

  return worksResponse?.contents.map((work) => ({
    workId: work.id,
  }));
}

export default async function Page({ params }: Props) {
  const { workId } = await params;
  const work = await getWork(workId);

  if (!work) {
    notFound();
  }

  return (
    <>
      <Container className="flex flex-col gap-y-4 pt-3 md:pt-6">
        <h1 className="text-2xl tracking-[0.1em] md:text-3xl">
          {work.siteName}
        </h1>
        <p className="text-sm font-bold tracking-[0.1em] md:text-base">
          {work.companyName}
        </p>
      </Container>

      <Container>
        {work.thumbnail && (
          <Image
            priority
            className="mt-7 block md:mt-14"
            src={work.thumbnail.url}
            alt={`${work.companyName}のサムネイル`}
            width={work.thumbnail.width}
            height={work.thumbnail.height}
          />
        )}

        {work.heading && (
          <p className="mt-10 border-t pt-10 text-xl tracking-[0.1em] sm:text-2xl md:mt-20">
            {work.heading}
          </p>
        )}
        {work.description && (
          <p className="typography-body-md mt-6 max-w-[500px] whitespace-pre-line sm:mt-10">
            {work.description.trim()}
          </p>
        )}

        {work.detailImages.length > 0 && (
          <div className="mt-10 flex flex-col gap-y-8 md:mt-20 md:gap-y-16">
            {work.detailImages.map((image, index) => (
              <Image
                key={index}
                className="block"
                src={image.url}
                alt={`${work.companyName}のサムネイル`}
                width={image.width}
                height={image.height}
              />
            ))}
          </div>
        )}

        <div className="mt-10 flex flex-col gap-y-10 md:mt-20">
          <WorkTagGroupsAlign className="border-t pt-6 md:pt-10">
            {work.categories.length > 0 && (
              <WorkTagGroup
                label="Category"
                tagGridClassName="-mx-(--side-space) px-(--side-space) sm:mx-0 sm:px-0"
              >
                {work.categories.map((category) => (
                  <WorkTag
                    href={`/works?category=${category.id}`}
                    key={category.id}
                    variant="category"
                  >
                    {category.name}
                  </WorkTag>
                ))}
              </WorkTagGroup>
            )}
            {work.keywords.length > 0 && (
              <WorkTagGroup
                label="Keyword"
                tagGridClassName="-mx-(--side-space) px-(--side-space) sm:mx-0 sm:px-0"
              >
                {work.keywords.map((keyword) => (
                  <WorkTag
                    href={`/works?keyword=${keyword.id}`}
                    key={keyword.id}
                    variant="keyword"
                  >
                    {keyword.name}
                  </WorkTag>
                ))}
              </WorkTagGroup>
            )}
          </WorkTagGroupsAlign>

          {work.url && (
            <div className="w-fit">
              <div className="border-b pb-3 text-sm font-medium">WEBSITE</div>
              <div className="mt-3">
                <TextLink
                  externalIcon
                  target="_blank"
                  rel="noopener noreferrer"
                  href={work.url}
                  className="text-sm font-medium"
                >
                  {work.url}
                </TextLink>
              </div>
            </div>
          )}

          {Object.keys(work.credits).length > 1 && (
            <Credit credits={work.credits} />
          )}
        </div>
      </Container>

      {work.relatedWorks.length > 0 && (
        <RelatedWorks
          relatedWorks={work.relatedWorks}
          className="mt-20 md:mt-36"
        />
      )}

      <Container className="mt-20 pb-20 md:mt-40 md:pb-40">
        <ContactBanner className="mx-auto" />
      </Container>
    </>
  );
}
