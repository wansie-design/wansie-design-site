"use client";

import { useSearchParams } from "next/navigation";

import { type MockGetWorksResponse } from "@/api-client/_mock";
import { WorkCard } from "@/features/works/work-card";
import { WorkCardGrid } from "@/features/works/work-card-grid";
import { Container } from "@/shared/design-system/container";
import { OutlinedButton } from "@/shared/design-system/outlined-button";
import { IDS } from "@/shared/id";

import { scrollToWorksGridTop } from "./lib/scroll-to-works-grid-top";
import { useUpdateSearchParams } from "./works-search-bar/use-update-search-params";

export function WorksSearchResult({
  worksResponse,
  hasNextPage,
}: {
  worksResponse: MockGetWorksResponse;
  hasNextPage: boolean;
}) {
  const searchParams = useSearchParams();
  const updateSearchParams = useUpdateSearchParams();

  const handleViewMoreClick = () => {
    const page = Number(searchParams.get("page") || 1);
    const nextPage = page + 1;
    updateSearchParams([{ name: "page", value: nextPage.toString() }]);
  };

  const onTagClick = (name: string, value: string) => {
    updateSearchParams([{ name, value }], false);
    scrollToWorksGridTop();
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
                categoryTagButtons={work.categories.map((category) => ({
                  label: category.label,
                  onClick: () => onTagClick("category", category.value),
                }))}
                keywordTagButtons={work.keywords.map((keyword) => ({
                  label: keyword.label,
                  onClick: () => onTagClick("keyword", keyword.value),
                }))}
              />
            ))}
          </WorkCardGrid>
        </div>
      </Container>

      {hasNextPage && (
        <div className="mt-20 flex justify-center">
          <OutlinedButton
            type="button"
            alignType="left"
            rightIcon="arrow-down"
            className="w-[100px]"
            onClick={handleViewMoreClick}
          >
            View More
          </OutlinedButton>
        </div>
      )}
    </>
  );
}
