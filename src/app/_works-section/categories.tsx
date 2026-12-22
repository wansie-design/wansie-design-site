import { type ReactNode } from "react";

// 実績セクションのカテゴリ名と説明文。サイトの方針を伝える大事な文章なので、1か所にまとめて管理する。
export const WORKS_CATEGORY_TEXT: Record<
  "branding" | "onlineCommerce" | "webCommunication",
  { title: string; description: ReactNode }
> = {
  branding: {
    title: "Branding Design",
    description: (
      <>
        ブランドの“想い”を可視化し、世界観を一貫して伝えるためのデザインを提案しています。
        <br className="hidden lg:inline" />
        ロゴやサイト、グラフィックなど、ブランドの核となる表現を丁寧に設計・制作します。
      </>
    ),
  },
  onlineCommerce: {
    title: "Online Commerce",
    description: (
      <>
        商品やブランドの魅力を“売れる仕組み”としてオンライン上に構築。
        <br className="hidden lg:inline" />
        EC立ち上げからCMS開発、運用導線までを設計し、使いやすさと発信力を両立した販売環境を整えます。
      </>
    ),
  },
  webCommunication: {
    title: "Web Communication",
    description: (
      <>
        SNSをはじめとしたオンラインでの発信を、ブランドの声として丁寧に設計・運用。
        <br className="hidden lg:inline" />
        “誰に、何を、どう届けるか”を整理し、継続的に伝わる仕組みを伴走型で支援しています。
      </>
    ),
  },
};
