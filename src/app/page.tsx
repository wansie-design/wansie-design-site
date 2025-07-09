import { mockGetNewsArticles, mockGetWorks } from "@/api-client/_mock";
import { ContactBanner } from "@/features/contact-banner";
import { WorkCard } from "@/features/works/work-card";
import { WorkCardGrid } from "@/features/works/work-card-grid";
import { Container } from "@/shared/design-system/container";
import { Placeholder } from "@/shared/design-system/placeholder";

import { ClientLogoGrid } from "./_clients/client-logo-grid";
import { TopNewsList } from "./_news/top-news-list";
import { serviceItems } from "./_service/data";
import { ServiceCardGrid } from "./_service/service-card";
import { HeadingLv1 } from "./_ui/heading";
import { MockContentLayout } from "./_ui/mock-content-layout";
import { CategoryHeading } from "./_works/category-heading";
import { WorkSummary } from "./_works/work-summary";

export default async function Home() {
  const mockBrandingDesignWorksResult = await mockGetWorks({
    limit: 3,
    category: "...",
  });

  const mockOnlineCommerceWorksResult = await mockGetWorks({
    limit: 3,
    category: "...",
  });

  const mockWebCommunicationWorksResult = await mockGetWorks({
    limit: 3,
    category: "...",
  });

  const mockNewsArticlesResult = await mockGetNewsArticles({
    limit: 4,
  });

  return (
    <>
      <Placeholder className="h-[400px] md:h-[560px]">
        ヒーローヘッダーが入ります
      </Placeholder>
      <Container className="pt-20 pb-24 md:pb-48">
        <section>
          <HeadingLv1 variant="bordered">ABOUT US</HeadingLv1>
          <MockContentLayout n={5} className="mt-12" />
        </section>

        <section className="mt-32">
          <HeadingLv1 variant="bordered">WORKS</HeadingLv1>
          <section className="mt-8 sm:mt-12">
            <CategoryHeading no={1}>Branding Design</CategoryHeading>
            <WorkSummary
              className="mt-5"
              viewMoreVisible={
                mockBrandingDesignWorksResult.contents.length >= 3
              }
              description={
                <>
                  ブランドの“想い”を可視化し、世界観を一貫して伝えるためのデザインを提案しています。
                  <br className="hidden lg:inline" />
                  ロゴやサイト、グラフィックなど、ブランドの核となる表現を丁寧に設計・制作します。
                </>
              }
            />
            <WorkCardGrid column="lg:3" className="mt-9">
              {mockBrandingDesignWorksResult.contents.map((work) => (
                <WorkCard
                  key={work.id}
                  href={`/works/${work.id}`}
                  thumbnailSrc={work.thumbnailSrc}
                  title={work.title}
                  companyName={work.companyName}
                  keywordTagLinks={work.keywords.map((keyword) => ({
                    href: `/works?keyword=${keyword.value}`,
                    label: keyword.label,
                  }))}
                />
              ))}
            </WorkCardGrid>
          </section>

          <section className="mt-8 sm:mt-12">
            <CategoryHeading no={2}>Online Commerce</CategoryHeading>
            <WorkSummary
              className="mt-5"
              viewMoreVisible={
                mockWebCommunicationWorksResult.contents.length >= 3
              }
              description={
                <>
                  商品やブランドの魅力を“売れる仕組み”としてオンライン上に構築。
                  <br className="hidden lg:inline" />
                  EC立ち上げからCMS開発、運用導線までを設計し、使いやすさと発信力を両立した販売環境を整えます。
                </>
              }
            />
            <WorkCardGrid column="lg:3" className="mt-9">
              {mockWebCommunicationWorksResult.contents.map((work) => (
                <WorkCard
                  key={work.id}
                  href={`/works/${work.id}`}
                  thumbnailSrc={work.thumbnailSrc}
                  title={work.title}
                  companyName={work.companyName}
                  keywordTagLinks={work.keywords.map((keyword) => ({
                    href: `/works?keyword=${keyword.value}`,
                    label: keyword.label,
                  }))}
                />
              ))}
            </WorkCardGrid>
          </section>

          <section className="mt-8 sm:mt-12">
            <CategoryHeading no={3}>Web Communication</CategoryHeading>
            <WorkSummary
              className="mt-5"
              viewMoreVisible={
                mockOnlineCommerceWorksResult.contents.length >= 3
              }
              description={
                <>
                  SNSをはじめとしたオンラインでの発信を、ブランドの声として丁寧に設計・運用。
                  <br className="hidden lg:inline" />
                  “誰に、何を、どう届けるか”を整理し、継続的に伝わる仕組みを伴走型で支援しています。
                </>
              }
            />
            <WorkCardGrid column="lg:3" className="mt-9">
              {mockOnlineCommerceWorksResult.contents.map((work) => (
                <WorkCard
                  key={work.id}
                  href={`/works/${work.id}`}
                  thumbnailSrc={work.thumbnailSrc}
                  title={work.title}
                  companyName={work.companyName}
                  keywordTagLinks={work.keywords.map((keyword) => ({
                    href: `/works?keyword=${keyword.value}`,
                    label: keyword.label,
                  }))}
                />
              ))}
            </WorkCardGrid>
          </section>
        </section>

        <section className="mt-24 md:mt-48">
          <HeadingLv1 id="service-menu" variant="bordered">
            SERVICE MENU
          </HeadingLv1>
          <p className="typography-body-md mt-5">
            ブランドやプロダクトの立ち上げ・発信に必要なクリエイティブとシステム開発をワンストップで対応しています。
            <br />
            ロゴやWEBサイトの制作、EC構築、CMS開発、SNS運用設計など、幅広い領域をカバー。
          </p>
          <ServiceCardGrid className="mt-14" items={serviceItems} />
        </section>

        <section className="mt-14 md:mt-28">
          <HeadingLv1 variant="normal" className="text-center indent-[0.04em]">
            CLIENT
          </HeadingLv1>
          <ClientLogoGrid className="mt-5" />
        </section>

        <section className="mt-12 md:mt-36 lg:flex lg:justify-between">
          <HeadingLv1
            id="news"
            variant="normal"
            className="text-center lg:text-left lg:leading-9"
          >
            NEWS
          </HeadingLv1>
          <TopNewsList
            className="mt-8 sm:mt-12 lg:mt-0 lg:max-w-[740px]"
            newsArticles={mockNewsArticlesResult}
          />
        </section>

        <ContactBanner className="mx-auto mt-10 md:mt-20" />
      </Container>
    </>
  );
}
