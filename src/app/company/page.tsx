import { type Metadata } from "next";

import { ContactBanner } from "@/features/contact-banner";
import { Back } from "@/shared/design-system/back";
import { Container } from "@/shared/design-system/container";
import { cn, join } from "@/shared/design-system/lib/cn";
import { PagePrimaryHeading } from "@/shared/design-system/page-primary-heading";
import { DESCRIPTIONS, OGP_IMAGE_PATH } from "@/shared/metadata/constant";

export const metadata: Metadata = {
  alternates: { canonical: "/company" },
  title: "会社概要｜WANSIE DESIGN",
  description: DESCRIPTIONS.company,
  openGraph: {
    type: "website",
    title: "会社概要｜WANSIE DESIGN",
    description: DESCRIPTIONS.company,
    images: OGP_IMAGE_PATH,
  },
};

const companyRecords = [
  { title: "会社名", description: "株式会社mid", position: "left" },
  { title: "代表", description: "代表取締役社長 廣田将大", position: "left" },
  {
    title: "住所",
    description: `東京都新宿区新宿5-11-25\nアソルティ新宿五丁目ビル 201`,
    position: "left",
  },
  { title: "資本金", description: "1,735万円", position: "right" },
  { title: "電話番号", description: "03-6869-7785", position: "right" },
  {
    title: "主要取引",
    description: `さわやか信用金庫 新宿西支店\n楽天銀行 第二営業支店`,
    position: "right",
  },
] as const;

interface CompanyInfoListProps {
  records: ReadonlyArray<{ title: string; description: string }>;
  className?: string;
}

function CompanyInfoList({ records, className }: CompanyInfoListProps) {
  return (
    <dl className={cn("typography-body-sm space-y-5 md:space-y-10", className)}>
      {records.map((record) => (
        <div
          key={record.title}
          className="border-gray-dark flex border-b pb-5 md:pb-10"
        >
          <dt className="w-28 text-left align-top font-normal">
            {record.title}
          </dt>
          <dd className="text-left align-top whitespace-pre-wrap">
            {record.description}
          </dd>
        </div>
      ))}
    </dl>
  );
}

export default function Page() {
  return (
    <>
      <PagePrimaryHeading
        backgroundImgUrls={{
          "@1x": "/images/heading-bg-foot.png",
          "@2x": "/images/heading-bg-foot@2x.png",
        }}
      >
        Company
      </PagePrimaryHeading>
      <Container className="pt-14 pb-20 md:pt-28 md:pb-40">
        <CompanyInfoList records={companyRecords} className="md:hidden" />
        <div
          className={join(
            "hidden",
            "mx-auto w-full max-w-[760px] justify-between md:flex",
          )}
        >
          <CompanyInfoList
            className="w-[335px]"
            records={companyRecords.filter(
              ({ position }) => position === "left",
            )}
          />
          <CompanyInfoList
            className="w-[335px]"
            records={companyRecords.filter(
              ({ position }) => position === "right",
            )}
          />
        </div>
        <div className="mt-14 flex justify-center md:mt-28">
          <Back />
        </div>
        <ContactBanner className="mx-auto mt-20 md:mt-36" />
      </Container>
    </>
  );
}
