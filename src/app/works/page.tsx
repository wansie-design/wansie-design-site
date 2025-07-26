import { type Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import { getCategories } from "@/api-client/endpoints/category";
import { getKeywords } from "@/api-client/endpoints/keyword";
import { getWorks } from "@/api-client/endpoints/work";
import { ContactBanner } from "@/features/contact-banner";
import { buildFilters } from "@/lib/microcms";
import { type SearchParamsProp } from "@/lib/next-js";
import { Container } from "@/shared/design-system/container";
import { PagePrimaryHeading } from "@/shared/design-system/page-primary-heading";
import { DESCRIPTIONS, OGP_IMAGE_PATH } from "@/shared/metadata/constant";

import { defaultQuery, parseQuery } from "./_query/query-schema";
import { WorksSearchBar } from "./_ui/works-search-bar";
import { WorksSearchResult } from "./_ui/works-search-result";

export const metadata: Metadata = {
  title: "WORKS | WANSIE DESIGN",
  description: DESCRIPTIONS.base,
  openGraph: {
    type: "website",
    title: "WORKS | WANSIE DESIGN",
    description: DESCRIPTIONS.base,
    images: OGP_IMAGE_PATH,
  },
};

const PER_PAGE = 12;

export default async function Page({
  searchParams,
}: {
  searchParams: SearchParamsProp;
}) {
  const [categoriesResponse, keywordsResponse] = await Promise.all([
    getCategories(),
    getKeywords(),
  ]);

  if (!categoriesResponse || !keywordsResponse) notFound();

  const query = await parseQuery(searchParams, {
    categories: categoriesResponse.contents,
    keywords: keywordsResponse.contents,
  });

  const page = Number(query.page || defaultQuery.page);

  const worksResponse = await getWorks({
    limit: PER_PAGE * page,
    filters: buildFilters(
      {
        "categories[contains]": {
          value: query.category || defaultQuery.category,
          enabled: (value) => !!value && value !== "all",
        },
        "keywords[contains]": {
          value: query.keyword || defaultQuery.keyword,
          enabled: (value) => !!value,
        },
      },
      "[and]",
    ),
  });

  if (!worksResponse) notFound();

  const hasNextPage = PER_PAGE * page < worksResponse.totalCount;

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

      <div className="pt-4 sm:pt-14">
        <Suspense>
          <WorksSearchBar
            categories={categoriesResponse.contents}
            keywords={keywordsResponse.contents}
            defaultValues={{
              category: query.category ?? defaultQuery.category,
              keyword: query.keyword ?? defaultQuery.keyword,
            }}
          />
        </Suspense>
        <WorksSearchResult
          worksResponse={worksResponse}
          hasNextPage={hasNextPage}
        />
      </div>

      <Container className="pt-20 pb-20 md:pb-40">
        <ContactBanner className="mx-auto mt-10 md:mt-20" />
      </Container>
    </>
  );
}
