import { type Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { getWork, getWorks } from "@/api-client/endpoints/work";
import {
  getWorkResponseSchema,
  getWorksResponseSchema,
} from "@/api-client/models/work";
import { ContactBanner } from "@/features/contact-banner";
import { TagLink } from "@/features/works/tag-link";
import { Container } from "@/shared/design-system/container";
import { PagePrimaryHeading } from "@/shared/design-system/page-primary-heading";
import { OGP_IMAGE_PATH } from "@/shared/metadata/constant";

import { Credit } from "./_credit";
import { RelatedWorks } from "./_related-works";
import { Placeholder } from "./_ui/placeholder";
import { TagLinkGrid } from "./_ui/tag-link-grid";

function truncate(text: string, maxLength: number) {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength) + "...";
}

interface Props {
  params: Promise<{ workId: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { workId } = await params;

  let work = await getWork(workId);
  work = getWorkResponseSchema.parse(work);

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

export async function generateStaticParams() {
  let worksResponse = await getWorks();
  worksResponse = getWorksResponseSchema.parse(worksResponse);

  return worksResponse.contents.map((work) => ({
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
      <PagePrimaryHeading
        backgroundImgUrls={{
          "@1x": "/images/heading-bg-human-and-clothes.png",
          "@2x": "/images/heading-bg-human-and-clothes@2x.png",
        }}
      >
        WORKS
      </PagePrimaryHeading>
      <Container className="mt-10 sm:mt-20">
        <Placeholder className="flex h-[707px] w-full items-center justify-center">
          サムネイルが入ります
        </Placeholder>
        <h2 className="mt-10 text-2xl tracking-[0.1em] sm:mt-20 sm:text-3xl">
          {work.siteName}
        </h2>
        <p className="mt-4 text-lg font-bold tracking-[0.1em] sm:mt-7 sm:text-xl">
          {work.companyName}
        </p>
        <hr className="mt-10" />
        <p className="mt-10 text-xl tracking-[0.1em] sm:text-2xl">
          {work.heading}
        </p>
        <p className="typography-body-md mt-6 max-w-[500px] whitespace-pre-line sm:mt-10">
          {work.description}
        </p>
        <Placeholder className="mt-10 flex h-[1000px] w-full items-center justify-center sm:mt-20">
          詳細画像が入ります
        </Placeholder>
        <hr className="mt-10 sm:mt-20" />
        <div className="mt-10 space-y-4 sm:mt-10 sm:space-y-2.5">
          <TagLinkGrid
            label="CATEGORY"
            toggleContainerClassName="-mx-(--side-space) px-(--side-space) sm:mx-0 sm:px-0"
          >
            {work.categories.map((category) => (
              <TagLink
                as={Link}
                href={`/works?category=${category.id}`}
                key={category.id}
                variant="category"
              >
                {category.name}
              </TagLink>
            ))}
          </TagLinkGrid>
          <TagLinkGrid
            label="KEYWORD"
            toggleContainerClassName="-mx-(--side-space) px-(--side-space) sm:mx-0 sm:px-0"
          >
            {work.keywords.map((keyword) => (
              <TagLink
                as={Link}
                href={`/works?keyword=${keyword.id}`}
                key={keyword.id}
                variant="keyword"
              >
                {keyword.name}
              </TagLink>
            ))}
          </TagLinkGrid>
        </div>

        {Object.keys(work.credits).length > 1 && (
          <Credit credits={work.credits} className="mt-9" />
        )}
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
