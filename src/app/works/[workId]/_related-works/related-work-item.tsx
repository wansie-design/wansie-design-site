import { type RelatedWork } from "@/api-client/models/work";
import { WORK_TILE_SIZES, WorkTile, yearOf } from "@/features/works/work-tile";

export function RelatedWorkItem({ work }: { work: RelatedWork }) {
  return (
    <WorkTile
      href={`/works/${work.id}`}
      thumbnailSrc={work.thumbnail?.url}
      title={work.siteName}
      companyName={work.companyName}
      year={yearOf(work.publishedAt)}
      imageSizes={WORK_TILE_SIZES}
    />
  );
}
