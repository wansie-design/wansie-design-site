import { type Metadata } from "next";

import { getWorks } from "@/api-client/endpoints/work";
import { ContactBanner } from "@/features/contact-banner";
import { WorksGallery } from "@/features/works-gallery";
import { Container } from "@/shared/design-system/container";
import { GridBackdrop } from "@/shared/design-system/grid-backdrop";
import { join } from "@/shared/design-system/lib/cn";
import { DESCRIPTIONS, SITE_URL } from "@/shared/metadata/constant";

import { AboutUsSection } from "./_about-us-section";
import { FaqSection } from "./_faq-section";
import { HeroSection } from "./_hero-section";
import { NewsSection } from "./_news-section";
import { ServiceMenuSection } from "./_service-menu-section";
import { TrustSection } from "./_trust-section";
import { WorksSection } from "./_works-section";

export const metadata: Metadata = { alternates: { canonical: "/" } };

// 検索エンジンに、会社とサイトの情報を伝える（構造化データ）
const JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "WANSIE DESIGN",
  url: SITE_URL,
  logo: `${SITE_URL}/wansie-logo.svg`,
  description: DESCRIPTIONS.base,
  parentOrganization: {
    "@type": "Organization",
    name: "株式会社mid",
    url: "https://mid-group.jp/",
  },
};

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
            heading: work.heading,
            categories: work.categories.map((c) => c.name),
            publishedAt: work.publishedAt,
            credits: work.credits,
          },
        ]
      : [],
  );

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
      />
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
        </Container>
        {/* 実績のギャラリー：中央の小さな四角（ロゴ入り）が広がり、スクロールに合わせて実績が横に並んで進む */}
        <WorksGallery items={reelItems} />
        <Container
          wide
          className={join(
            "flex flex-col pt-24 pb-4 md:pt-36 md:pb-16",
            // セクション間は大きく空ける（見出しと中身の間は各セクションで小さく保つ）
            "gap-y-20 md:gap-y-36 lg:gap-y-48",
          )}
        >
          <ServiceMenuSection />
          <TrustSection />
          <NewsSection />
          <FaqSection />
          <div className="flex justify-center">
            <ContactBanner className="grow" />
          </div>
        </Container>
      </div>
    </>
  );
}
