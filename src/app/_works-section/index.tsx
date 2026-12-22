import { notFound } from "next/navigation";

import { getWorks } from "@/api-client/endpoints/work";
import { type GetWorksResponse } from "@/api-client/models/work";
import { createQueryString } from "@/shared/create-query-string";

import { HeadingLv1 } from "../_ui/heading";
import { CategoryHeading } from "./category-heading";
import { CATEGORY_IDS } from "./models/category-id";
import {
  WorkCardScrollView,
  type WorkCardScrollViewProps,
} from "./work-card-scroll-view";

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
      filters: `categories[contains]${CATEGORY_IDS.BRANDING}`,
    }),
    getWorks({
      limit: LIMIT,
      filters: `categories[contains]${CATEGORY_IDS.ONLINE_COMMERCE}`,
    }),
    getWorks({
      limit: LIMIT,
      filters: `categories[contains]${CATEGORY_IDS.WEB_COMMUNICATION}`,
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
      <HeadingLv1 variant="bordered" className="uppercase">
        Works
      </HeadingLv1>

      <div className="mt-5 flex flex-col gap-y-8 md:mt-6 md:gap-y-10">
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
              viewMoreHref={`/works?category=${CATEGORY_IDS.BRANDING}`}
            >
              Branding Design
            </CategoryHeading>
            <WorkCardScrollView
              className="mt-4 md:mt-9"
              items={mapResponseToWorkCardItemsProps(
                brandingDesignWorksResponse,
                CATEGORY_IDS.BRANDING,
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
              viewMoreHref={`/works?category=${CATEGORY_IDS.ONLINE_COMMERCE}`}
            >
              Online Commerce
            </CategoryHeading>
            <WorkCardScrollView
              className="mt-4 md:mt-9"
              items={mapResponseToWorkCardItemsProps(
                onlineCommerceWorksResponse,
                CATEGORY_IDS.ONLINE_COMMERCE,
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
              viewMoreHref={`/works?category=${CATEGORY_IDS.WEB_COMMUNICATION}`}
            >
              Web Communication
            </CategoryHeading>
            <WorkCardScrollView
              className="mt-4 md:mt-9"
              items={mapResponseToWorkCardItemsProps(
                webCommunicationWorksResponse,
                CATEGORY_IDS.WEB_COMMUNICATION,
              )}
            />
          </section>
        )}
      </div>
    </section>
  );
}
