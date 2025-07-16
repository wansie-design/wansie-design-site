import { IDS } from "@/shared/id";

import { HeadingLv1 } from "../_ui/heading";
import { serviceItems } from "./data";
import { ServiceCardGrid } from "./service-card";

export function ServiceMenuSection({ className }: { className?: string }) {
  return (
    <section className={className}>
      <HeadingLv1 id={IDS.serviceMenu} variant="bordered">
        SERVICE MENU
      </HeadingLv1>
      <p className="typography-body-md mt-5">
        ブランドやプロダクトの立ち上げ・発信に必要なクリエイティブとシステム開発をワンストップで対応しています。
        <br />
        ロゴやWEBサイトの制作、EC構築、CMS開発、SNS運用設計など、幅広い領域をカバー。
      </p>
      <ServiceCardGrid className="mt-14" items={serviceItems} />
    </section>
  );
}
