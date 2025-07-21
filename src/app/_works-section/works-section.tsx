import { notFound } from "next/navigation";

import { mockGetWorks } from "@/api-client/_mock";
import { createQueryString } from "@/shared/create-query-string";

import { HeadingLv1 } from "../_ui/heading";
import { CategoryHeading } from "./category-heading";
import { WorkCardScrollView } from "./work-card-scroll-view";

export async function WorksSection() {
  const [
    brandingDesignWorksResponse,
    onlineCommerceWorksResponse,
    webCommunicationWorksResponse,
  ] = await Promise.all([
    mockGetWorks({ limit: 3, category: "..." }),
    mockGetWorks({ limit: 3, category: "..." }),
    mockGetWorks({ limit: 3, category: "..." }),
  ]);

  if (
    !brandingDesignWorksResponse ||
    !onlineCommerceWorksResponse ||
    !webCommunicationWorksResponse
  ) {
    notFound();
  }

  if (
    brandingDesignWorksResponse.totalCount === 0 &&
    onlineCommerceWorksResponse.totalCount === 0 &&
    webCommunicationWorksResponse.totalCount === 0
  ) {
    return null;
  }

  return (
    <section>
      <HeadingLv1 variant="bordered">WORKS</HeadingLv1>

      <div className="mt-5 space-y-8 md:mt-6 md:space-y-10">
        {brandingDesignWorksResponse.totalCount > 0 && (
          <section>
            <CategoryHeading
              description={
                <>
                  ブランドの“想い”を可視化し、世界観を一貫して伝えるためのデザインを提案しています。
                  <br className="hidden lg:inline" />
                  ロゴやサイト、グラフィックなど、ブランドの核となる表現を丁寧に設計・制作します。
                </>
              }
              viewMoreHref="/works?category=branding"
            >
              Branding Design
            </CategoryHeading>
            <WorkCardScrollView
              className="mt-4 md:mt-9"
              items={brandingDesignWorksResponse.contents.map((work) => ({
                id: work.id,
                href: `/works/${work.id}`,
                thumbnailSrc: work.thumbnailSrc,
                title: work.title,
                companyName: work.companyName,
                keywordTagLinks: work.keywords.map((keyword) => {
                  const queryString = createQueryString({
                    category: "branding",
                    keyword: keyword.value,
                  });

                  return {
                    href: `/works?${queryString}`,
                    label: keyword.label,
                  };
                }),
              }))}
            />
          </section>
        )}

        {onlineCommerceWorksResponse.totalCount > 0 && (
          <section>
            <CategoryHeading
              description={
                <>
                  商品やブランドの魅力を“売れる仕組み”としてオンライン上に構築。
                  <br className="hidden lg:inline" />
                  EC立ち上げからCMS開発、運用導線までを設計し、使いやすさと発信力を両立した販売環境を整えます。
                </>
              }
              viewMoreHref="/works?category=online-commerce"
            >
              Online Commerce
            </CategoryHeading>
            <WorkCardScrollView
              className="mt-4 md:mt-9"
              items={onlineCommerceWorksResponse.contents.map((work) => ({
                id: work.id,
                href: `/works/${work.id}`,
                thumbnailSrc: work.thumbnailSrc,
                title: work.title,
                companyName: work.companyName,
                keywordTagLinks: work.keywords.map((keyword) => {
                  const queryString = createQueryString({
                    category: "online-commerce",
                    keyword: keyword.value,
                  });

                  return {
                    href: `/works?${queryString}`,
                    label: keyword.label,
                  };
                }),
              }))}
            />
          </section>
        )}

        {webCommunicationWorksResponse.totalCount > 0 && (
          <section>
            <CategoryHeading
              description={
                <>
                  SNSをはじめとしたオンラインでの発信を、ブランドの声として丁寧に設計・運用。
                  <br className="hidden lg:inline" />
                  “誰に、何を、どう届けるか”を整理し、継続的に伝わる仕組みを伴走型で支援しています。
                </>
              }
              viewMoreHref="/works?category=web-communication"
            >
              Web Communication
            </CategoryHeading>
            <WorkCardScrollView
              className="mt-4 md:mt-9"
              items={webCommunicationWorksResponse.contents.map((work) => ({
                id: work.id,
                href: `/works/${work.id}`,
                thumbnailSrc: work.thumbnailSrc,
                title: work.title,
                companyName: work.companyName,
                keywordTagLinks: work.keywords.map((keyword) => {
                  const queryString = createQueryString({
                    category: "web-communication",
                    keyword: keyword.value,
                  });

                  return {
                    href: `/works?${queryString}`,
                    label: keyword.label,
                  };
                }),
              }))}
            />
          </section>
        )}
      </div>
    </section>
  );
}
