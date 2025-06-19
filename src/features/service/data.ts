import { type ServiceCardItem } from "./ui/service-card";

export const serviceItems = [
  {
    no: 1,
    title: "SERVICE",
    description:
      "ブランドプロダクト開発のサンプリづくり支援をいたします。ブランドプロダクト開発のサンプリづくり支援をいたします。",
    listItems: ["BRAND LOGO", "Photo Shoot", "IT Consulting"],
    titleFontSize: "large",
    titleTracking: "loose",
  },
  {
    no: 2,
    title: "DESIGN",
    description:
      "ブランドプロダクト開発のサンプリづくり支援をいたします。ブランドプロダクト開発のサンプリづくり支援をいたします。",
    listItems: ["Illustration", "Branding Site", "Service LP"],
    titleFontSize: "large",
    titleTracking: "loose",
  },
  {
    no: 3,
    title: "EC PLATFORM",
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
    titleFontSize: "large",
    titleTracking: "normal",
  },
  {
    no: 4,
    title: "CMS",
    description:
      "ブランドプロダクト開発のサンプリづくり支援をいたします。ブランドプロダクト開発のサンプリづくり支援をいたします。",
    listItems: ["STUDIO", "Wordpress", "microCMS"],
    titleFontSize: "large",
    titleTracking: "loose",
  },
  {
    no: 5,
    title: "Development Language",
    description:
      "ブランドプロダクト開発のサンプリづくり支援をいたします。ブランドプロダクト開発のサンプリづくり支援をいたします。",
    listItems: ["React / Next.js", "Branding Site", "Service LP"],
    titleFontSize: "medium",
    titleTracking: "normal",
  },
  {
    no: 6,
    title: "Web Communication",
    description:
      "ブランドプロダクト開発のサンプリづくり支援をいたします。ブランドプロダクト開発のサンプリづくり支援をいたします。",
    listItems: ["Mail Magazine", "SNS運用代行", "SEO"],
    titleFontSize: "medium",
    titleTracking: "normal",
  },
] as const satisfies ServiceCardItem[];
