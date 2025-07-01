import { type Metadata } from "next";
import { Suspense } from "react";

import { mockGetWorks } from "@/api-client/_mock";
import { ContactBanner } from "@/features/contact/ui/contact-banner";
import { WorksSearchBar } from "@/features/works/ui/works-search-bar";
import { type SearchParamsPropType } from "@/lib/next-js";
import { Container } from "@/shared/design-system/container";
import { PagePrimaryHeading } from "@/shared/design-system/page-primary-heading";

import { WorksSearchResult } from "../../features/works/ui/works-search-result";
import { defaultQuery, parseQuery } from "./query-schema";

export const metadata: Metadata = {
  title: "WORKS | WANSIE DESIGN",
};

const LIMIT = 12;

export default async function Page({
  searchParams,
}: {
  searchParams: SearchParamsPropType;
}) {
  const query = await parseQuery(searchParams);
  const page = Number(query.page || defaultQuery.page);

  const worksResponse = await mockGetWorks({
    limit: LIMIT * page,
    category: query.category ?? defaultQuery.category,
    keyword: query.keyword ?? defaultQuery.keyword,
  });

  const hasNextPage = LIMIT * page < worksResponse.totalCount;

  return (
    <>
      <PagePrimaryHeading backgroundImgUrl="/images/heading-bg-human-and-clothes.png">
        WORKS
      </PagePrimaryHeading>

      <div className="pt-4 sm:pt-14">
        <Suspense>
          <WorksSearchBar
            defaultValues={{
              category: query.category ?? defaultQuery.category,
              keyword: query.keyword ?? defaultQuery.keyword,
            }}
            className="sticky top-0 z-10"
          />
        </Suspense>
        <WorksSearchResult
          worksResponse={worksResponse}
          hasNextPage={hasNextPage}
        />
      </div>

      <Container className="pt-20 pb-24 md:pb-48">
        <ContactBanner className="mx-auto mt-10 md:mt-20" />
      </Container>
    </>
  );
}
