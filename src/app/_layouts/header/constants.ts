import { IDS } from "@/shared/id";

export const NAV_ITEMS = [
  { href: "/", label: "Top" },
  { href: "/works", label: "Works" },
  { href: "/columns", label: "Column" },
  { href: `/#${IDS.serviceMenu}`, label: "Service menu" },
  { href: `/#${IDS.news}`, label: "News" },
  { href: "/company", label: "Company" },
  { href: "/contact", label: "Contact" },
] as const;
