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
import { GridBackdrop } from "@/shared/design-system/grid-backdrop";
import { DESCRIPTIONS, OGP_IMAGE_PATH } from "@/shared/metadata/constant";

import { defaultQuery, parseQuery } from "./_query/query-schema";
import { WorksSearchBar } from "./_ui/works-search-bar";
import { WorksSearchResult } from "./_ui/works-search-result";

export const metadata: Metadata = {
  alternates: { canonical: "/works" },
  title: "制作実績（WEBサイト・ブランディング）｜WANSIE DESIGN",
  description: DESCRIPTIONS.works,
  openGraph: {
    type: "website",
    title: "制作実績（WEBサイト・ブランディング）｜WANSIE DESIGN",
    description: DESCRIPTIONS.works,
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
    <div className="relative bg-white">
      <GridBackdrop />
      <Container wide className="relative pt-10 md:pt-16">
        <div className="border-t-foreground border-t pt-3 md:pt-4">
          <h1 className="m-rise text-[clamp(3.5rem,14vw,14rem)] leading-[0.88] font-medium tracking-[-0.055em]">
            Works
          </h1>
        </div>
        <p className="typography-body-md mt-6 max-w-[34rem] md:mt-8">
          ブランドやサービスの立ち上げ・発信を支えた、制作実績の一部です。
        </p>
      </Container>

      <div className="relative">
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

      <Container wide className="relative pt-24 pb-4 md:pt-40 md:pb-16">
        <ContactBanner />
      </Container>
    </div>
  );
}
