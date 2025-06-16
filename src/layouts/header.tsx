import { Container } from "@/shared/design-system/container";

import { ActiveLink } from "./active-link";
import { HeaderHomeLink } from "./header-home-link";

const navItems = [
  { href: "/works", label: "WORKS" },
  { href: "/#service-menu", label: "SERVICE MENU" },
  { href: "/#news", label: "NEWS" },
  { href: "/contact", label: "CONTACT" },
] as const;

export function Header() {
  return (
    <Container
      as="header"
      className="font-montserrat flex h-20 items-center justify-between"
    >
      <div className="flex items-center gap-x-3">
        <HeaderHomeLink />
        <p className="hidden translate-y-1.5 pb-0.5 text-sm font-semibold lg:inline">
          online for all brands.
        </p>
      </div>
      <nav aria-label="グローバルナビゲーション">
        <ul className="flex gap-x-4">
          {navItems.map(({ href, label }) => (
            <li key={href}>
              <ActiveLink
                href={href}
                className="text-sm font-bold tracking-[0.05em] underline-offset-[6px] hover:underline"
              >
                {label}
              </ActiveLink>
            </li>
          ))}
        </ul>
      </nav>
    </Container>
  );
}
