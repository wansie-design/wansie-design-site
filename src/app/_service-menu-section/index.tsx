import { IDS } from "@/shared/id";

import { AnchorLinkOffsetWrap } from "../_ui/anchor-link-offset-wrap";
import { HeadingLv1 } from "../_ui/heading";
import { serviceItems } from "./data";
import { type ServiceArticle, ServiceCards } from "./service-cards";

export function ServiceMenuSection({
  articles,
}: {
  // サービス名 → 関連記事。記事機能ができたら、ここへ渡す（無ければ「相談する」導線を表示）
  articles?: Record<string, ServiceArticle[]>;
} = {}) {
  return (
    <section>
      <AnchorLinkOffsetWrap id={IDS.serviceMenu}>
        <HeadingLv1 variant="bordered">Service menu</HeadingLv1>
      </AnchorLinkOffsetWrap>

      <p className="typography-body-md m-rise mt-6 md:mt-8">
        ブランドやプロダクトの立ち上げ・発信に必要なクリエイティブとシステム開発をワンストップで対応しています。
        <br />
        ロゴやWEBサイトの制作、EC構築、CMS開発、SNS運用設計など、幅広い領域をカバー。
      </p>

      <div className="mt-12 md:mt-16">
        <ServiceCards items={serviceItems} articles={articles} />
      </div>
    </section>
  );
}
