import { IDS } from "@/shared/id";

export const NAV_ITEMS = [
  { href: "/", label: "Top" },
  { href: "/works", label: "Works" },
  { href: `/#${IDS.serviceMenu}`, label: "Service menu" },
  { href: `/#${IDS.news}`, label: "News" },
  // HubSpot疎通確認用の暫定ページに飛ばす
  // https://github.com/wansie-design/wansie-design-site/issues/233#issue-3322542093
  // TODO: あとで "/contact" に戻す
  { href: "/contact-test", label: "Contact" },
] as const;
