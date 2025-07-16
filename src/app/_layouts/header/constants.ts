import { IDS } from "@/shared/id";

export const NAV_ITEMS = [
  { href: "/", label: "TOP" },
  { href: "/works", label: "WORKS" },
  { href: `/#${IDS.serviceMenu}`, label: "SERVICE MENU" },
  { href: `/#${IDS.news}`, label: "NEWS" },
  { href: "/contact", label: "CONTACT" },
] as const;
