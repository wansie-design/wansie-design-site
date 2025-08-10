import { IDS } from "@/shared/id";

import { AnchorLinkOffsetWrap } from "../_ui/anchor-link-offset-wrap";
import { HeadingLv1 } from "../_ui/heading";
import { serviceItems } from "./data";
import { ServiceCardGrid } from "./service-card";

export function ServiceMenuSection() {
  return (
    <section>
      <AnchorLinkOffsetWrap id={IDS.serviceMenu}>
        <HeadingLv1 variant="bordered" className="uppercase">
          Service menu
        </HeadingLv1>
      </AnchorLinkOffsetWrap>

      <p className="typography-body-md mt-5">
        ブランドやプロダクトの立ち上げ・発信に必要なクリエイティブとシステム開発をワンストップで対応しています。
        <br />
        ロゴやWEBサイトの制作、EC構築、CMS開発、SNS運用設計など、幅広い領域をカバー。
      </p>
      <ServiceCardGrid className="mt-7 md:mt-14" items={serviceItems} />
    </section>
  );
}
