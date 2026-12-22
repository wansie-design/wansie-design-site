import { IDS } from "@/shared/id";

import { AnchorLinkOffsetWrap } from "../_ui/anchor-link-offset-wrap";
import { HeadingLv1 } from "../_ui/heading";
import { TopNewsList } from "./top-news-list";

export function NewsSection() {
  return (
    <section>
      <AnchorLinkOffsetWrap id={IDS.news}>
        <HeadingLv1 variant="bordered">News</HeadingLv1>
      </AnchorLinkOffsetWrap>
      <TopNewsList className="mt-10 md:mt-16" />
    </section>
  );
}
