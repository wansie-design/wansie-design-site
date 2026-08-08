import { type ServiceCardItem } from "./service-card";

export const serviceItems = [
  {
    title: "Branding",
    description:
      "ブランドの核となる想いを言語化し、ロゴ・撮影・IT設計まで一気通貫で形にします。「らしさ」を定義するところから伴走します。",
    listItems: ["BRAND LOGO", "Photo Shoot", "IT Consulting"],
  },
  {
    title: "Design",
    description:
      "イラスト・ブランディングサイト・サービスLPなど、世界観を一貫して伝えるビジュアルを設計。見た人の記憶に残る表現に仕上げます。",
    listItems: ["Illustration", "Branding Site", "Service LP"],
  },
  {
    title: "EC Platform",
    description:
      "Shopify・楽天・Amazon・Yahoo!など主要モールに対応し、「売れる仕組み」をオンライン上に構築。立ち上げから運用導線まで整えます。",
    listItems: [
      "EC CUBE",
      "Shopify",
      "楽天モール",
      "Yahoo ショッピング",
      "Q10モール",
      "Amazon",
    ],
  },
  {
    title: "CMS",
    description:
      "STUDIO・WordPress・microCMSで、更新しやすい運用体制を構築。公開後に自走できるサイトをお渡しします。",
    listItems: ["STUDIO", "Wordpress", "microCMS"],
  },
  {
    title: "Development",
    description:
      "React / Next.jsによるモダンな開発で、表現力とパフォーマンスを両立。ブランディングサイトからサービスLPまで対応します。",
    listItems: ["React / Next.js", "Branding Site", "Service LP"],
  },
  {
    title: "Web Communication",
    description:
      "メルマガ・SNS運用代行・SEOで、「誰に・何を・どう届けるか」を設計。継続的に伝わる発信を伴走型で支援します。",
    listItems: ["Mail Magazine", "SNS運用代行", "SEO"],
  },
] as const satisfies ServiceCardItem[];
