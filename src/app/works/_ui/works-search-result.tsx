"use client";

import { useSearchParams } from "next/navigation";

import { type GetWorksResponse } from "@/api-client/models/work";
import { ViewMoreButton } from "@/features/works/view-more-button";
import { WorkCardGrid } from "@/features/works/work-card-grid";
import { WorkCardGridItem } from "@/features/works/work-card-grid-item";
import { createQueryString } from "@/shared/create-query-string";
import { Container } from "@/shared/design-system/container";

import { useReplaceWithQuery } from "./use-replace-with-query";

export function WorksSearchResult({
  worksResponse,
  hasNextPage,
}: {
  worksResponse: GetWorksResponse;
  hasNextPage: boolean;
}) {
  const searchParams = useSearchParams();
  const replaceWithQuery = useReplaceWithQuery();

  const handleViewMoreClick = () => {
    const page = Number(searchParams.get("page") || 1);
    const nextPage = page + 1;
    replaceWithQuery({ page: nextPage }, true);
  };

  if (worksResponse.totalCount === 0) {
    return (
      <Container className="pt-20">
        <div className="typography-body-md text-center indent-[0.1em]">
          <p>該当する検索結果が見つかりませんでした。</p>
          <p>条件を変更して再度お試しください。</p>
        </div>
      </Container>
    );
  }

  return (
    <>
      <Container>
        <div className="space-y-12 pt-6 sm:pt-12">
          <WorkCardGrid>
            {worksResponse.contents.map((work) => (
              <WorkCardGridItem
                key={work.id}
                href={`/works/${work.id}`}
                thumbnailSrc={work.thumbnail?.url}
                title={work.siteName}
                companyName={work.companyName}
                categoryTagLinks={work.categories.map((category) => {
                  const queryString = createQueryString({
                    category: category.id,
                    keyword: searchParams.get("keyword"),
                  });

                  return {
                    label: category.name,
                    href: `/works?${queryString}`,
                  };
                })}
                keywordTagLinks={work.keywords.map((keyword) => {
                  const queryString = createQueryString({
                    category: searchParams.get("category"),
                    keyword: keyword.id,
                  });

                  return {
                    label: keyword.name,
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
            type="button"
            rightIcon="arrow-down"
            onClick={handleViewMoreClick}
          />
        </div>
      )}
    </>
  );
}
