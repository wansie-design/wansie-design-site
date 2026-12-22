"use client";

import { useSearchParams } from "next/navigation";

import { type GetWorksResponse } from "@/api-client/models/work";
import { ViewMore } from "@/features/works/view-more";
import {
  WORK_TILE_SIZES,
  WorkTile,
  WorkTileGrid,
  yearOf,
} from "@/features/works/work-tile";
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
      <Container wide className="pt-20">
        <div className="typography-body-md text-center indent-[0.1em]">
          <p>該当する検索結果が見つかりませんでした。</p>
          <p>条件を変更して再度お試しください。</p>
        </div>
      </Container>
    );
  }

  return (
    <>
      <Container wide>
        <div className="pt-10 md:pt-16">
          <WorkTileGrid>
            {worksResponse.contents.map((work) => (
              <WorkTile
                key={work.id}
                href={`/works/${work.id}`}
                thumbnailSrc={work.thumbnail?.url}
                title={work.siteName}
                companyName={work.companyName}
                year={yearOf(work.publishedAt)}
                imageSizes={WORK_TILE_SIZES}
              />
            ))}
          </WorkTileGrid>
        </div>
      </Container>

      {hasNextPage && (
        <div className="mt-24 flex justify-center">
          <ViewMore type="button" arrow="down" onClick={handleViewMoreClick} />
        </div>
      )}
    </>
  );
}
