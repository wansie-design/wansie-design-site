import { IDS } from "@/shared/id";

import { HeadingLv1 } from "../_ui/heading";
import { TopNewsList } from "./top-news-list";

export function NewsSection() {
  return (
    <section className="lg:flex lg:justify-between">
      <HeadingLv1
        id={IDS.news}
        variant="normal"
        className="text-center lg:text-left lg:leading-9"
      >
        NEWS
      </HeadingLv1>
      <TopNewsList className="mt-4 sm:mt-6 lg:mt-0 lg:max-w-[740px]" />
    </section>
  );
}
