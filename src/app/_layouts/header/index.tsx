import Link from "next/link";

import { Container } from "@/shared/design-system/container";

import { NAV_ITEMS } from "./constants";
import { HeaderHomeLink } from "./header-home-link";
import { HeaderShell } from "./header-shell";
import { MobileDrawer } from "./mobile-drawer";

export function Header() {
  return (
    <HeaderShell>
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
        <nav
          aria-label="グローバルナビゲーション"
          className="hidden items-center gap-x-6 md:flex"
        >
          <ul className="flex gap-x-4">
            {NAV_ITEMS.filter(
              ({ href }) => href !== "/" && href !== "/contact",
            ).map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  className="group block py-2.5 text-sm font-bold tracking-[0.05em] uppercase"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
          {/* お問い合わせだけ、塗りつぶしのボタンにして目立たせる（暗い面では白地・黒文字に反転） */}
          <Link
            href="/contact"
            className="bg-foreground border-foreground group-data-[hero=true]/header:text-foreground inline-flex h-11 items-center gap-x-2.5 border px-6 text-sm font-bold tracking-[0.05em] text-white uppercase transition-colors duration-300 group-data-[hero=true]/header:border-white group-data-[hero=true]/header:bg-white hover:opacity-75"
          >
            <span
              aria-hidden
              className="size-1.5 animate-pulse rounded-full bg-current"
            />
            Contact
            <span aria-hidden>→</span>
          </Link>
        </nav>
      </Container>
    </HeaderShell>
  );
}
