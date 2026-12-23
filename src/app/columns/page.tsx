import { type Metadata } from "next";
import { notFound } from "next/navigation";

import { getColumns } from "@/api-client/endpoints/column";
import { ContactBanner } from "@/features/contact-banner";
import { type SearchParamsProp } from "@/lib/next-js";
import { Container } from "@/shared/design-system/container";
import { GridBackdrop } from "@/shared/design-system/grid-backdrop";
import { OGP_IMAGE_PATH } from "@/shared/metadata/constant";

import { ColumnList } from "./_ui/column-list";
import { pageHref } from "./_ui/pagination";

const PER_PAGE = 9;
const DESCRIPTION =
  "ブランドづくり、WEBサイト、EC、SNS運用について、WANSIE DESIGNが現場の目線で書くコラムです。";

interface Props {
  searchParams: SearchParamsProp;
}

async function parsePage(searchParams: SearchParamsProp) {
  const { page } = await searchParams;
  const number = Number(page ?? 1);

  return Number.isInteger(number) && number >= 1 ? number : 1;
}

async function parseCategory(searchParams: SearchParamsProp) {
  const { category } = await searchParams;

  return typeof category === "string" && category ? category : undefined;
}

export async function generateMetadata({
  searchParams,
}: Props): Promise<Metadata> {
  const page = await parsePage(searchParams);
  const category = await parseCategory(searchParams);
  const title =
    page > 1
      ? `コラム（${page}ページ目）｜WANSIE DESIGN`
      : "コラム｜WANSIE DESIGN";

  return {
    alternates: { canonical: pageHref(page, category) },
    title,
    description: DESCRIPTION,
    openGraph: {
      type: "website",
      title,
      description: DESCRIPTION,
      images: OGP_IMAGE_PATH,
    },
  };
}

export default async function Page({ searchParams }: Props) {
  const page = await parsePage(searchParams);
  const category = await parseCategory(searchParams);
  // タグの一覧と絞り込みのため、まとめて取得してから、ページに分ける（上限100件）
  const response = await getColumns({ limit: 100, orders: "-publishedAt" });
  const all = response?.contents ?? [];
  const filtered = category
    ? all.filter((column) => column.categories?.some((t) => t.id === category))
    : all;
  const totalPages = Math.ceil(filtered.length / PER_PAGE);

  // 存在しないページ番号
  if (response && page > 1 && page > totalPages) notFound();

  return (
    <div className="relative bg-white">
      <GridBackdrop />
      <Container wide className="relative pt-10 md:pt-16">
        <div className="border-t-foreground border-t pt-3 md:pt-4">
          <h1 className="m-rise text-[clamp(3.5rem,14vw,14rem)] leading-[0.88] font-medium tracking-[-0.055em]">
            Column
          </h1>
        </div>
        <p className="typography-body-md mt-6 max-w-[34rem] md:mt-8">
          ブランドづくりや、WEBサイトの運用に役立つ話をまとめています。
        </p>
      </Container>

      <Container wide className="relative pt-10 md:pt-16">
        <ColumnList columns={all.map(({ body: _, ...column }) => column)} />
      </Container>

      <Container wide className="relative pt-24 pb-4 md:pt-40 md:pb-16">
        <ContactBanner />
      </Container>
    </div>
  );
}
