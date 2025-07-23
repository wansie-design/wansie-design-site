import { notFound } from "next/navigation";

import { getWorks } from "@/api-client/endpoints/work";
import { type GetWorksResponse } from "@/api-client/models/work";
import { createQueryString } from "@/shared/create-query-string";

import { HeadingLv1 } from "../_ui/heading";
import { CategoryHeading } from "./category-heading";
import {
  WorkCardScrollView,
  type WorkCardScrollViewProps,
} from "./work-card-scroll-view";

const BRANDING_ID = "branding";
const ONLINE_COMMERCE_ID = "online-commerce";
const WEB_COMMUNICATION_ID = "web-communication";

const LIMIT = 3;

function mapResponseToWorkCardItemsProps(
  response: GetWorksResponse,
  linkCategoryId: string,
): WorkCardScrollViewProps["items"] {
  return response.contents.map((work) => ({
    id: work.id,
    href: `/works/${work.id}`,
    thumbnailSrc: work.thumbnail?.url,
    title: work.siteName,
    companyName: work.companyName,
    keywordTagLinks: work.keywords.map((keyword) => {
      const queryString = createQueryString({
        category: linkCategoryId,
        keyword: keyword.id,
      });

      return {
        href: `/works?${queryString}`,
        label: keyword.name,
      };
    }),
  }));
}

export async function WorksSection() {
  const [
    brandingDesignWorksResponse,
    onlineCommerceWorksResponse,
    webCommunicationWorksResponse,
  ] = await Promise.all([
    getWorks({
      limit: LIMIT,
      filters: `categories[contains]${BRANDING_ID}`,
    }),
    getWorks({
      limit: LIMIT,
      filters: `categories[contains]${ONLINE_COMMERCE_ID}`,
    }),
    getWorks({
      limit: LIMIT,
      filters: `categories[contains]${WEB_COMMUNICATION_ID}`,
    }),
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
              viewMoreHref={`/works?category=${BRANDING_ID}`}
            >
              Branding Design
            </CategoryHeading>
            <WorkCardScrollView
              className="mt-4 md:mt-9"
              items={mapResponseToWorkCardItemsProps(
                brandingDesignWorksResponse,
                BRANDING_ID,
              )}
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
              viewMoreHref={`/works?category=${ONLINE_COMMERCE_ID}`}
            >
              Online Commerce
            </CategoryHeading>
            <WorkCardScrollView
              className="mt-4 md:mt-9"
              items={mapResponseToWorkCardItemsProps(
                onlineCommerceWorksResponse,
                ONLINE_COMMERCE_ID,
              )}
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
              viewMoreHref={`/works?category=${WEB_COMMUNICATION_ID}`}
            >
              Web Communication
            </CategoryHeading>
            <WorkCardScrollView
              className="mt-4 md:mt-9"
              items={mapResponseToWorkCardItemsProps(
                webCommunicationWorksResponse,
                WEB_COMMUNICATION_ID,
              )}
            />
          </section>
        )}
      </div>
    </section>
  );
}
