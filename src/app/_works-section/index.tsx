import { notFound } from "next/navigation";

import { getWorks } from "@/api-client/endpoints/work";
import { type GetWorksResponse } from "@/api-client/models/work";
import { createQueryString } from "@/shared/create-query-string";

import { HeadingLv1 } from "../_ui/heading";
import { WORKS_CATEGORY_TEXT } from "./categories";
import { CATEGORY_IDS } from "./models/category-id";
import { type WorkCardScrollViewProps } from "./work-card-scroll-view";
import { WorksShowcase } from "./works-showcase";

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

  const categories = [
    {
      id: CATEGORY_IDS.BRANDING,
      ...WORKS_CATEGORY_TEXT.branding,
      response: brandingDesignWorksResponse,
    },
    {
      id: CATEGORY_IDS.ONLINE_COMMERCE,
      ...WORKS_CATEGORY_TEXT.onlineCommerce,
      response: onlineCommerceWorksResponse,
    },
    {
      id: CATEGORY_IDS.WEB_COMMUNICATION,
      ...WORKS_CATEGORY_TEXT.webCommunication,
      response: webCommunicationWorksResponse,
    },
  ]
    .filter(({ response }) => response.totalCount > 0)
    .map(({ id, title, description, response }) => ({
      id,
      title,
      description,
      viewMoreHref: `/works?category=${id}`,
      items: mapResponseToWorkCardItemsProps(response, id),
    }));

  return (
    <section>
      <HeadingLv1 variant="bordered">Works</HeadingLv1>

      <div className="mt-8 md:mt-14">
        <WorksShowcase categories={categories} />
      </div>
    </section>
  );
}
