import { getWorks } from "@/api-client/endpoints/work";
import { ContactBanner } from "@/features/contact-banner";
import { WorksGallery } from "@/features/works-gallery";
import { WorksReel } from "@/features/works-reel";
import { Container } from "@/shared/design-system/container";
import { GridBackdrop } from "@/shared/design-system/grid-backdrop";
import { join } from "@/shared/design-system/lib/cn";

import { AboutUsSection } from "./_about-us-section";
import { ClientSection } from "./_client-section";
import { HeroSection } from "./_hero-section";
import { NewsSection } from "./_news-section";
import { ServiceMenuSection } from "./_service-menu-section";
import { TrustSection } from "./_trust-section";
import { WorksSection } from "./_works-section";

export default async function Home() {
  // 実績のリール用に、サムネイルのある実績を新しい順に取得する
  const worksResponse = await getWorks({ limit: 8 });
  const reelItems = (worksResponse?.contents ?? []).flatMap((work) =>
    work.thumbnail
      ? [
          {
            id: work.id,
            title: work.siteName,
            companyName: work.companyName,
            imageSrc: work.thumbnail.url,
          },
        ]
      : [],
  );

  return (
    <>
      <HeroSection />
      {/* 次のセクションが、MVの上に重なってくる */}
      <div className="relative z-[1] bg-white">
        <GridBackdrop />
        <Container
          wide
          className={join(
            "flex flex-col pt-14 pb-24 md:pt-28 md:pb-36",
            // セクション間は大きく空ける（見出しと中身の間は各セクションで小さく保つ）
            "gap-y-20 md:gap-y-36 lg:gap-y-48",
          )}
        >
          <AboutUsSection />
          <WorksSection />
          <ServiceMenuSection />
        </Container>
        {/* 実績のリール：中央の四角（ロゴ入り）が全面に広がり、スクロールで映像が進む */}
        <WorksReel items={reelItems} />
        {/* 実績のギャラリー：リールの続きで、スクロールに合わせて実績が横に並んで進む */}
        <WorksGallery items={reelItems} />
        <Container
          wide
          className={join(
            "flex flex-col pt-24 pb-24 md:pt-36 md:pb-48",
            // セクション間は大きく空ける（見出しと中身の間は各セクションで小さく保つ）
            "gap-y-20 md:gap-y-36 lg:gap-y-48",
          )}
        >
          <TrustSection />
          <ClientSection />
          <NewsSection />
          <div className="flex justify-center">
            <ContactBanner className="grow" />
          </div>
        </Container>
      </div>
    </>
  );
}
