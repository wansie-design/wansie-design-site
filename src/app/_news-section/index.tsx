import { IDS } from "@/shared/id";

import { AnchorLinkOffsetWrap } from "../_ui/anchor-link-offset-wrap";
import { HeadingLv1 } from "../_ui/heading";
import { TopNewsList } from "./top-news-list";

export function NewsSection() {
  return (
    <section className="lg:flex lg:justify-between">
      <AnchorLinkOffsetWrap id={IDS.news}>
        <HeadingLv1
          variant="normal"
          className="text-center uppercase lg:text-left"
        >
          News
        </HeadingLv1>
      </AnchorLinkOffsetWrap>
      {/* HACK: lg:mt-6 はタイトルと水平位置を合わせるため */}
      <TopNewsList className="mt-4 sm:mt-6 lg:mt-6 lg:max-w-[740px]" />
    </section>
  );
}
