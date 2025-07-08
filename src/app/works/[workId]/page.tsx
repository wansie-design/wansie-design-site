import { type Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { mockGetWork, mockGetWorks } from "@/api-client/_mock";
import { ContactBanner } from "@/features/contact/ui/contact-banner";
import { TagButton } from "@/features/works/ui/tag-button";
import { TagLinkGrid } from "@/features/works/ui/tag-link-grid";
import { Container } from "@/shared/design-system/container";
import { join } from "@/shared/design-system/lib/cn";
import { PagePrimaryHeading } from "@/shared/design-system/page-primary-heading";
import { Placeholder } from "@/shared/ui/placeholder";

interface Props {
  params: Promise<{ workId: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { workId } = await params;

  const work = await mockGetWork(workId);

  return {
    title: `${work?.title} | WANSIE DESIGN`,
  };
}

export async function generateStaticParams() {
  const works = await mockGetWorks({});

  return works.contents.map((work) => ({
    workId: work.id,
  }));
}

export default async function Page({ params }: Props) {
  const { workId } = await params;
  const work = await mockGetWork(workId);

  if (!work) {
    notFound();
  }

  return (
    <>
      <PagePrimaryHeading backgroundImgUrl="/images/heading-bg-human-and-clothes.png">
        WORKS
      </PagePrimaryHeading>
      <Container className="pt-10 pb-24 sm:pt-20 md:pb-48">
        <Placeholder className="h-[707px] w-full" />
        <h2 className="mt-10 text-2xl tracking-[0.1em] sm:mt-20 sm:text-3xl">
          {work.title}
        </h2>
        <p className="mt-4 text-lg font-bold tracking-[0.1em] sm:mt-7 sm:text-xl">
          {work.companyName}
        </p>
        <hr className="mt-10" />
        <p className="mt-10 text-xl tracking-[0.1em] sm:text-2xl">
          {work.overview}
        </p>
        <p className="typography-body-md mt-6 max-w-[500px] whitespace-pre-line sm:mt-10">
          {work.description}
        </p>
        <Placeholder className="mt-10 h-[1000px] w-full sm:mt-20" />
        <hr className="mt-10 sm:mt-20" />
        <div className="mt-10 space-y-4 sm:mt-10 sm:space-y-2.5">
          <TagLinkGrid
            label="CATEGORY"
            toggleContainerClassName={join(
              "-mx-5 *:first:ml-5 *:last:mr-5",
              "sm:-mx-0 sm:*:first:ml-0 sm:*:last:mr-0",
            )}
          >
            {work.categories.map((category) => (
              <TagButton
                as={Link}
                href={`/works?category=${category.value}`}
                key={category.value}
                variant="category"
              >
                {category.label}
              </TagButton>
            ))}
          </TagLinkGrid>
          <TagLinkGrid
            label="KEYWORD"
            toggleContainerClassName={join(
              "-mx-5 *:first:ml-5 *:last:mr-5",
              "sm:-mx-0 sm:*:first:ml-0 sm:*:last:mr-0",
            )}
          >
            {work.keywords.map((keyword) => (
              <TagButton
                as={Link}
                href={`/works?keyword=${keyword.value}`}
                key={keyword.value}
                variant="keyword"
              >
                {keyword.label}
              </TagButton>
            ))}
          </TagLinkGrid>
        </div>
        <div className="mt-9 w-fit text-sm font-medium">
          <p>CREDIT</p>
          <hr className="mt-3" />
          <dl className="mt-3">
            <div className="flex">
              <dt className="w-[110px]">Client : </dt>
              <dd>Shohey Ohtani</dd>
            </div>
            <div className="flex">
              <dt className="w-[110px]">Producer : </dt>
              <dd>Shohey Ohtani</dd>
            </div>
            <div className="flex">
              <dt className="w-[110px]">Art Director : </dt>
              <dd>Shohey Ohtani</dd>
            </div>
            <div className="flex">
              <dt className="w-[110px]">Designer :</dt>
              <dd>Shohey Ohtani</dd>
            </div>
            <div className="flex">
              <dt className="w-[110px]">Engineer : </dt>
              <dd>Shohey Ohtani</dd>
            </div>
          </dl>
        </div>

        <ContactBanner className="mx-auto mt-20 md:mt-40" />
      </Container>
    </>
  );
}
