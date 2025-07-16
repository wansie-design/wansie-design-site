import { mockGetWorks } from "@/api-client/_mock";
import { WorkCard } from "@/features/works/work-card";
import { createQueryString } from "@/shared/create-query-string";

import { HeadingLv1 } from "../_ui/heading";
import { CategoryHeading } from "./category-heading";
import { WorkCardContainer } from "./work-card-container";

export async function WorksSection() {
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

  return (
    <section>
      <HeadingLv1 variant="bordered">WORKS</HeadingLv1>

      <section className="mt-6 md:mt-12">
        <CategoryHeading
          no={1}
          description={
            <>
              ブランドの“想い”を可視化し、世界観を一貫して伝えるためのデザインを提案しています。
              <br className="hidden lg:inline" />
              ロゴやサイト、グラフィックなど、ブランドの核となる表現を丁寧に設計・制作します。
            </>
          }
          viewMoreVisible={mockBrandingDesignWorksResult.totalCount > 3}
          viewMoreHref="/works?category=branding"
        >
          Branding Design
        </CategoryHeading>
        <WorkCardContainer className="mt-4 md:mt-9">
          {mockBrandingDesignWorksResult.contents.map((work) => (
            <WorkCard
              key={work.id}
              href={`/works/${work.id}`}
              thumbnailSrc={work.thumbnailSrc}
              title={work.title}
              companyName={work.companyName}
              keywordTagLinks={work.keywords.map((keyword) => {
                const queryString = createQueryString({
                  category: "branding",
                  keyword: keyword.value,
                });

                return {
                  href: `/works?${queryString}`,
                  label: keyword.label,
                };
              })}
            />
          ))}
        </WorkCardContainer>
      </section>

      <section className="mt-6 md:mt-16">
        <CategoryHeading
          no={2}
          description={
            <>
              商品やブランドの魅力を“売れる仕組み”としてオンライン上に構築。
              <br className="hidden lg:inline" />
              EC立ち上げからCMS開発、運用導線までを設計し、使いやすさと発信力を両立した販売環境を整えます。
            </>
          }
          viewMoreVisible={mockWebCommunicationWorksResult.totalCount > 3}
          viewMoreHref="/works?category=online-commerce"
        >
          Online Commerce
        </CategoryHeading>
        <WorkCardContainer className="mt-4 md:mt-9">
          {mockWebCommunicationWorksResult.contents.map((work) => (
            <WorkCard
              key={work.id}
              href={`/works/${work.id}`}
              thumbnailSrc={work.thumbnailSrc}
              title={work.title}
              companyName={work.companyName}
              keywordTagLinks={work.keywords.map((keyword) => {
                const queryString = createQueryString({
                  category: "online-commerce",
                  keyword: keyword.value,
                });

                return {
                  href: `/works?${queryString}`,
                  label: keyword.label,
                };
              })}
            />
          ))}
        </WorkCardContainer>
      </section>

      <section className="mt-6 md:mt-16">
        <CategoryHeading
          no={3}
          description={
            <>
              SNSをはじめとしたオンラインでの発信を、ブランドの声として丁寧に設計・運用。
              <br className="hidden lg:inline" />
              “誰に、何を、どう届けるか”を整理し、継続的に伝わる仕組みを伴走型で支援しています。
            </>
          }
          viewMoreVisible={mockOnlineCommerceWorksResult.totalCount >= 3}
          viewMoreHref="/works?category=web-communication"
        >
          Web Communication
        </CategoryHeading>
        <WorkCardContainer className="mt-4 md:mt-9">
          {mockOnlineCommerceWorksResult.contents.map((work) => (
            <WorkCard
              key={work.id}
              href={`/works/${work.id}`}
              thumbnailSrc={work.thumbnailSrc}
              title={work.title}
              companyName={work.companyName}
              keywordTagLinks={work.keywords.map((keyword) => {
                const queryString = createQueryString({
                  category: "web-communication",
                  keyword: keyword.value,
                });

                return {
                  href: `/works?${queryString}`,
                  label: keyword.label,
                };
              })}
            />
          ))}
        </WorkCardContainer>
      </section>
    </section>
  );
}
