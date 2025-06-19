import { ContactBanner } from "@/features/contact/ui/contact-banner";
import { serviceItems } from "@/features/service/data";
import { ServiceCardGrid } from "@/features/service/ui/service-card";
import { HeadingLv1 } from "@/features/top-page/ui/heading";
import { Container } from "@/shared/design-system/container";
import { cn } from "@/shared/design-system/lib/cn";
import { Placeholder, PlaceholderList } from "@/shared/ui/placeholder";

const mockContentLayout = (n: number, className?: string) => (
  <PlaceholderList className={className}>
    {Array.from({ length: n }).map((_, i) => {
      const num = i + 1;

      return (
        <Placeholder key={i} className="h-12 bg-gray-300 text-gray-600">
          Dummy content ({num} / {n})
        </Placeholder>
      );
    })}
  </PlaceholderList>
);

export default function Home() {
  return (
    <>
      <div className="flex h-[400px] items-center justify-center bg-gray-300 text-gray-600 md:h-[560px]">
        ヒーローヘッダーが入ります
      </div>
      <Container className="pt-20 pb-24 md:pb-48">
        <HeadingLv1 bordered>ABOUT US</HeadingLv1>
        {mockContentLayout(5, cn("mt-12"))}
        <HeadingLv1 className="mt-32" bordered>
          WORKS
        </HeadingLv1>
        {mockContentLayout(5, cn("mt-12"))}
        <HeadingLv1 className="mt-48" id="service-menu" bordered>
          SERVICE MENU
        </HeadingLv1>
        <p className="mt-5 text-sm">
          ブランドやプロダクトの立ち上げ・発信に必要なクリエイティブとシステム開発をワンストップで対応しています。
          <br />
          ロゴやWEBサイトの制作、EC構築、CMS開発、SNS運用設計など、幅広い領域をカバー。
        </p>
        <ServiceCardGrid className="mt-14" items={serviceItems} />
        <HeadingLv1 className="mt-28 text-center indent-[0.04em]">
          CLIENT
        </HeadingLv1>
        {mockContentLayout(5, cn("mt-5"))}
        <div className="mt-36 flex justify-between">
          <HeadingLv1 id="news">NEWS</HeadingLv1>
          {mockContentLayout(15, "w-[740px]")}
        </div>
        <ContactBanner className="mx-auto mt-10 md:mt-20" />
      </Container>
    </>
  );
}
