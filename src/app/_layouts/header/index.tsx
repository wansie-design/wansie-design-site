import Link from "next/link";

import { Container } from "@/shared/design-system/container";

import { NAV_ITEMS } from "./constants";
import { HeaderHomeLink } from "./header-home-link";
import { HeaderShell } from "./header-shell";
import { MobileDrawer } from "./mobile-drawer";

// すりガラス風の丸いカプセル。ページの上に浮かんで、スクロールしても常に見える。
const capsuleClassName =
  "pointer-events-auto rounded-full border border-foreground/10 bg-white/80 backdrop-blur-md transition-[background-color,border-color,backdrop-filter] duration-500 group-data-[hero=true]/header:border-white/30 group-data-[hero=true]/header:bg-transparent group-data-[hero=true]/header:backdrop-blur-none";

export function Header() {
  const navItems = NAV_ITEMS.filter(
    ({ href }) => href !== "/" && href !== "/contact",
  );

  return (
    // 帯そのものは透明。カプセルの部分だけ触れる
    <HeaderShell>
      <Container
        wide
        className="flex h-(--height-header) items-center justify-between gap-x-3"
      >
        <div
          className={`${capsuleClassName} flex items-center gap-x-3 py-1.5 pr-4 pl-3 sm:pr-5`}
        >
          <HeaderHomeLink />
          <p className="hidden pt-3 text-sm font-semibold lg:inline">
            bring power to your brands.
          </p>
        </div>

        <div className="flex items-center gap-x-2">
          <nav
            aria-label="グローバルナビゲーション"
            className={`${capsuleClassName} hidden p-1 md:block`}
          >
            <ul className="flex gap-x-1">
              {navItems.map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="hover:bg-foreground focus-visible:bg-foreground block rounded-full px-4 py-2 text-xs font-bold tracking-[0.08em] uppercase transition-colors duration-300 hover:text-white group-data-[hero=true]/header:hover:bg-white group-data-[hero=true]/header:hover:text-black focus-visible:text-white"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <Link
            href="/contact"
            className="bg-foreground group-data-[hero=true]/header:text-foreground pointer-events-auto hidden h-11 items-center gap-x-2 rounded-full px-5 text-xs font-bold tracking-[0.08em] text-white uppercase transition-colors transition-opacity duration-300 group-data-[hero=true]/header:bg-white hover:opacity-75 focus-visible:opacity-75 md:inline-flex"
          >
            Contact
            <span aria-hidden>→</span>
          </Link>
          <MobileDrawer triggerClassName={`${capsuleClassName} md:hidden`} />
        </div>
      </Container>
    </HeaderShell>
  );
}
