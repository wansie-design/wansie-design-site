import { type Metadata } from "next";

import { ContactBanner } from "@/features/contact/ui/contact-banner";
import { WorksSearchBar } from "@/features/works/ui/works-search-bar";
import { worksSearchBarSchema } from "@/features/works/ui/works-search-bar/schema";
import { type WorksSearchBarProps } from "@/features/works/ui/works-search-bar/works-search-bar";
import { type SearchParamsPropType } from "@/lib/next-js";
import { Container } from "@/shared/design-system/container";
import { OutlinedButton } from "@/shared/design-system/outlined-button";
import { PagePrimaryHeading } from "@/shared/design-system/page-primary-heading";
import { IDS } from "@/shared/id";
import { Placeholder } from "@/shared/ui/placeholder";

export const metadata: Metadata = {
  title: "WORKS | WANSIE DESIGN",
};

async function getDefaultValues(
  searchParams: SearchParamsPropType,
): Promise<WorksSearchBarProps["defaultValues"]> {
  const fallback = {
    category: "all",
    keyword: undefined,
  } as const satisfies WorksSearchBarProps["defaultValues"];

  const awaitedSearchParams = await searchParams;

  const searchParamsParseResult =
    worksSearchBarSchema.safeParse(awaitedSearchParams);

  if (!searchParamsParseResult.success) {
    return fallback;
  }

  const parsedSearchParams = searchParamsParseResult.data;

  return {
    category: parsedSearchParams.category ?? fallback.category,
    keyword: parsedSearchParams.keyword ?? fallback.keyword,
  };
}

export default async function Page({
  searchParams,
}: {
  searchParams: SearchParamsPropType;
}) {
  const defaultValues = await getDefaultValues(searchParams);

  return (
    <>
      <PagePrimaryHeading backgroundImgUrl="/images/heading-bg-human-and-clothes.png">
        WORKS
      </PagePrimaryHeading>

      <div className="pt-4 sm:pt-14">
        <WorksSearchBar
          defaultValues={defaultValues}
          className="sticky top-0 z-10"
        />
        <Container>
          <div className="space-y-12 pt-6 sm:pt-12" id={IDS.worksGrid}>
            <Placeholder className="h-[375px]">1/6</Placeholder>
            <Placeholder className="h-[375px]">2/6</Placeholder>
            <Placeholder className="h-[375px]">3/6</Placeholder>
            <Placeholder className="h-[375px]">4/6</Placeholder>
            <Placeholder className="h-[375px]">5/6</Placeholder>
            <Placeholder className="h-[375px]">6/6</Placeholder>
          </div>
        </Container>
        <div className="mt-20 flex justify-center">
          <OutlinedButton
            alignType="left"
            rightIcon="arrow-down"
            className="w-[100px]"
          >
            View More
          </OutlinedButton>
        </div>
      </div>

      <Container className="pt-20 pb-24 md:pb-48">
        <ContactBanner className="mx-auto mt-10 md:mt-20" />
      </Container>
    </>
  );
}
