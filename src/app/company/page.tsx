import { type Metadata } from "next";

import { ContactBanner } from "@/features/contact/ui/contact-banner";
import { BackButton } from "@/shared/design-system/back-button";
import { Container } from "@/shared/design-system/container";
import { cn } from "@/shared/design-system/lib/cn";
import { PagePrimaryHeading } from "@/shared/design-system/page-primary-heading";

export const metadata: Metadata = {
  title: "COMPANY | WANSIE DESIGN",
};

const companyRecords = [
  { title: "会社名", description: "株式会社mid", position: "left" },
  { title: "代表", description: "代表取締役社長 廣田将大", position: "left" },
  {
    title: "住所",
    // TODO: 文言確認
    description: `株式東京都新宿区新宿5-11-25\nアソルティ新宿五丁目ビル 201`,
    position: "left",
    className: cn("md:h-20"),
  },
  { title: "資本金", description: "1,735万円", position: "right" },
  { title: "電話番号", description: "03-6869-7785", position: "right" },
  {
    title: "主要取引",
    // TODO: 文言確認
    description: `銀行さわやか信用金庫\n新宿西支店\n楽天銀行 第二営業支店`,
    position: "right",
    className: cn("md:h-20"),
  },
] as const;

interface CompanyInfoListProps {
  records: ReadonlyArray<{
    title: string;
    description: string;
    className?: string;
  }>;
  className?: string;
}

function CompanyInfoList({ records, className }: CompanyInfoListProps) {
  return (
    <dl
      className={cn(
        "space-y-5 text-xs leading-[1.6] tracking-[0.25em] md:space-y-10",
        className,
      )}
    >
      {records.map((record) => (
        <div
          key={record.title}
          className={cn(
            // TODO: デザイントークンを利用する
            "flex border-b border-[#B6B6B6] pb-5 md:pb-10",
            record.className,
          )}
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
      <PagePrimaryHeading backgroundImgUrl="/images/heading-bg-foot.png">
        COMPANY
      </PagePrimaryHeading>
      <Container className="pt-14 pb-24 md:pt-28 md:pb-48">
        <CompanyInfoList records={companyRecords} className="md:hidden" />
        <div
          className={cn(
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
          <BackButton />
        </div>
        <ContactBanner className="mx-auto mt-20 md:mt-36" />
      </Container>
    </>
  );
}
