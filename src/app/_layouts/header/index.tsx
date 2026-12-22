import Link from "next/link";

import { Container } from "@/shared/design-system/container";

import { NAV_ITEMS } from "./constants";
import { HeaderHomeLink } from "./header-home-link";
import { MobileDrawer } from "./mobile-drawer";

export function Header() {
  return (
    <header className="border-b-foreground/15 sticky top-0 z-(--z-header) border-b bg-white">
      <Container
        wide
        className="flex h-(--height-header) items-center justify-between"
      >
        <div className="flex items-center gap-x-3">
          <HeaderHomeLink />
          <p className="hidden pt-3 text-sm font-semibold lg:inline">
            bring power to your brands.
          </p>
        </div>
        <MobileDrawer triggerClassName="md:hidden" />
        <nav aria-label="グローバルナビゲーション" className="hidden md:block">
          <ul className="flex gap-x-4">
            {NAV_ITEMS.filter(({ href }) => href !== "/").map(
              ({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="group block py-2.5 text-sm font-bold tracking-[0.05em] uppercase"
                  >
                    {label}
                  </Link>
                </li>
              ),
            )}
          </ul>
        </nav>
      </Container>
    </header>
  );
}
