import { type ServiceCardItem } from "./service-card";

export const serviceItems = [
  {
    title: "SERVICE",
    description:
      "ブランドプロダクト開発のサンプリづくり支援をいたします。ブランドプロダクト開発のサンプリづくり支援をいたします。",
    listItems: ["BRAND LOGO", "Photo Shoot", "IT Consulting"],
    titleFontSize: "large",
    titleTracking: "loose",
  },
  {
    title: "DESIGN",
    description:
      "ブランドプロダクト開発のサンプリづくり支援をいたします。ブランドプロダクト開発のサンプリづくり支援をいたします。",
    listItems: ["Illustration", "Branding Site", "Service LP"],
    titleFontSize: "large",
    titleTracking: "loose",
  },
  {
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
    title: "CMS",
    description:
      "ブランドプロダクト開発のサンプリづくり支援をいたします。ブランドプロダクト開発のサンプリづくり支援をいたします。",
    listItems: ["STUDIO", "Wordpress", "microCMS"],
    titleFontSize: "large",
    titleTracking: "loose",
  },
  {
    title: "Development Language",
    description:
      "ブランドプロダクト開発のサンプリづくり支援をいたします。ブランドプロダクト開発のサンプリづくり支援をいたします。",
    listItems: ["React / Next.js", "Branding Site", "Service LP"],
    titleFontSize: "medium",
    titleTracking: "normal",
  },
  {
    title: "Web Communication",
    description:
      "ブランドプロダクト開発のサンプリづくり支援をいたします。ブランドプロダクト開発のサンプリづくり支援をいたします。",
    listItems: ["Mail Magazine", "SNS運用代行", "SEO"],
    titleFontSize: "medium",
    titleTracking: "normal",
  },
] as const satisfies ServiceCardItem[];
