import { type ServiceCardItem } from "./service-card";

export const serviceItems = [
  {
    title: "Branding",
    description:
      "ブランドプロダクト開発のサンプリづくり支援をいたします。ブランドプロダクト開発のサンプリづくり支援をいたします。",
    listItems: ["BRAND LOGO", "Photo Shoot", "IT Consulting"],
  },
  {
    title: "Design",
    description:
      "ブランドプロダクト開発のサンプリづくり支援をいたします。ブランドプロダクト開発のサンプリづくり支援をいたします。",
    listItems: ["Illustration", "Branding Site", "Service LP"],
  },
  {
    title: "EC Platform",
    description:
      "ブランドプロダクト開発のサンプリづくり支援をいたします。ブランドプロダクト開発のサンプリづくり支援をいたします。",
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
      "ブランドプロダクト開発のサンプリづくり支援をいたします。ブランドプロダクト開発のサンプリづくり支援をいたします。",
    listItems: ["STUDIO", "Wordpress", "microCMS"],
  },
  {
    title: "Development",
    description:
      "ブランドプロダクト開発のサンプリづくり支援をいたします。ブランドプロダクト開発のサンプリづくり支援をいたします。",
    listItems: ["React / Next.js", "Branding Site", "Service LP"],
  },
  {
    title: "Web Communication",
    description:
      "ブランドプロダクト開発のサンプリづくり支援をいたします。ブランドプロダクト開発のサンプリづくり支援をいたします。",
    listItems: ["Mail Magazine", "SNS運用代行", "SEO"],
  },
] as const satisfies ServiceCardItem[];
