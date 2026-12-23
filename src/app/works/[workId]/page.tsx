import { type Metadata } from "next";
import { notFound } from "next/navigation";

import { getWork, getWorks } from "@/api-client/endpoints/work";
import { OGP_IMAGE_PATH } from "@/shared/metadata/constant";

import { WorkDetailView } from "./_work-detail-view";

function truncate(text: string, maxLength: number) {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength) + "...";
}

interface Props {
  params: Promise<{ workId: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { workId } = await params;

  const work = await getWork(workId);
  if (!work) return {};

  const title = `${work.siteName} | WANSIE DESIGN`;
  const description = work.description
    ? truncate(work.description, 90)
    : `${work.siteName}（${work.companyName}）の制作実績です。`;
  const ogpImagePath = work.thumbnail ? work.thumbnail.url : OGP_IMAGE_PATH;

  return {
    alternates: { canonical: `/works/${workId}` },
    title,
    description,
    openGraph: {
      type: "article",
      title,
      description,
      images: ogpImagePath,
    },
  };
}

export async function generateStaticParams(): Promise<
  Array<{ workId: string }>
> {
  const worksResponse = await getWorks();
  if (!worksResponse) return [];

  return worksResponse?.contents.map((work) => ({
    workId: work.id,
  }));
}

export default async function Page({ params }: Props) {
  const { workId } = await params;
  const work = await getWork(workId);

  if (!work) {
    notFound();
  }
  return <WorkDetailView work={work} />;
}
