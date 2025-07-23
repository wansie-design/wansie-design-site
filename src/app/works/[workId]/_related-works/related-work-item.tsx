import { notFound } from "next/navigation";

import { getCategories } from "@/api-client/endpoints/category";
import { getKeywords } from "@/api-client/endpoints/keyword";
import { type RelatedWork } from "@/api-client/models/work";
import { WorkCardGridItem } from "@/features/works/work-card-grid-item";

export async function RelatedWorkItem({ work }: { work: RelatedWork }) {
  const [categoriesResponse, keywordsResponse] = await Promise.all([
    getCategories({
      ids: work.categories.map(({ id }) => id),
    }),
    getKeywords({
      ids: work.keywords.map(({ id }) => id),
    }),
  ]);

  if (!categoriesResponse || !keywordsResponse) {
    notFound();
  }

  return (
    <WorkCardGridItem
      id={work.id}
      href={`/works/${work.id}`}
      thumbnailSrc={work.thumbnail?.url}
      title={work.siteName}
      companyName={work.companyName}
      categoryTagLinks={categoriesResponse.contents.map((category) => ({
        href: `/works?category=${category.id}`,
        label: category.name,
      }))}
      keywordTagLinks={keywordsResponse.contents.map((keyword) => ({
        href: `/works?keyword=${keyword.id}`,
        label: keyword.name,
      }))}
    />
  );
}
