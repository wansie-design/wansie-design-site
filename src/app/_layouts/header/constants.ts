import { IDS } from "@/shared/id";

export const NAV_ITEMS = [
  { href: "/", label: "Top" },
  { href: "/works", label: "Works" },
  { href: `/#${IDS.serviceMenu}`, label: "Service menu" },
  { href: `/#${IDS.news}`, label: "News" },
  { href: "/contact", label: "Contact" },
] as const;
