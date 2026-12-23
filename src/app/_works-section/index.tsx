import { getWorks } from "@/api-client/endpoints/work";

import { HeadingLv1 } from "../_ui/heading";
import { WORKS_CATEGORY_TEXT } from "./categories";
import { CATEGORY_IDS } from "./models/category-id";
import { WorksShowcase } from "./works-showcase";

const CATEGORIES = [
  { id: CATEGORY_IDS.BRANDING, ...WORKS_CATEGORY_TEXT.branding },
  { id: CATEGORY_IDS.ONLINE_COMMERCE, ...WORKS_CATEGORY_TEXT.onlineCommerce },
  {
    id: CATEGORY_IDS.WEB_COMMUNICATION,
    ...WORKS_CATEGORY_TEXT.webCommunication,
  },
].map((c) => ({ ...c, viewMoreHref: `/works?category=${c.id}` }));

export async function WorksSection() {
  // 分野ごとに、写真を1枚だけ添える（取得できないときは、文章だけで表示する）
  const categories = await Promise.all(
    CATEGORIES.map(async (category) => {
      const response = await getWorks({
        limit: 1,
        filters: `categories[contains]${category.id}`,
      });
      return {
        ...category,
        imageSrc: response?.contents[0]?.thumbnail?.url,
      };
    }),
  );

  return (
    <section>
      <HeadingLv1 variant="bordered">What we do</HeadingLv1>

      <div className="mt-8 md:mt-14">
        <WorksShowcase categories={categories} />
      </div>
    </section>
  );
}
