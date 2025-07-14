"use client";

import { useSearchParams } from "next/navigation";

import { type MockGetWorksResponse } from "@/api-client/_mock";
import { ViewMoreButton } from "@/features/works/view-more-button";
import { WorkCard } from "@/features/works/work-card";
import { WorkCardGrid } from "@/features/works/work-card-grid";
import { Container } from "@/shared/design-system/container";
import { IDS } from "@/shared/id";

import { createQueryString } from "./create-query-string";
import { useReplaceWithQuery } from "./use-replace-with-query";

export function WorksSearchResult({
  worksResponse,
  hasNextPage,
}: {
  worksResponse: MockGetWorksResponse;
  hasNextPage: boolean;
}) {
  const searchParams = useSearchParams();
  const replaceWithQuery = useReplaceWithQuery();

  const handleViewMoreClick = () => {
    const page = Number(searchParams.get("page") || 1);
    const nextPage = page + 1;
    replaceWithQuery({ page: nextPage }, true);
  };

  return (
    <>
      <Container>
        <div className="space-y-12 pt-6 sm:pt-12" id={IDS.worksGrid}>
          <WorkCardGrid column="md:2 lg:3">
            {worksResponse.contents.map((work) => (
              <WorkCard
                key={work.id}
                href={`/works/${work.id}`}
                thumbnailSrc={work.thumbnailSrc}
                title={work.title}
                companyName={work.companyName}
                categoryTagLinks={work.categories.map((category) => {
                  const queryString = createQueryString({
                    category: category.value,
                    keyword: searchParams.get("keyword"),
                  });

                  return {
                    label: category.label,
                    href: `/works?${queryString}`,
                  };
                })}
                keywordTagLinks={work.keywords.map((keyword) => {
                  const queryString = createQueryString({
                    category: searchParams.get("category"),
                    keyword: keyword.value,
                  });

                  return {
                    label: keyword.label,
                    href: `/works?${queryString}`,
                  };
                })}
              />
            ))}
          </WorkCardGrid>
        </div>
      </Container>

      {hasNextPage && (
        <div className="mt-20 flex justify-center">
          <ViewMoreButton
            rightIcon="arrow-down"
            onClick={handleViewMoreClick}
          />
        </div>
      )}
    </>
  );
}
