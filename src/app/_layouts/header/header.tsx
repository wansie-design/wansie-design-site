"use client";

import { type MouseEvent, useId, useState } from "react";

import { Container } from "@/shared/design-system/container";
import { join } from "@/shared/design-system/lib/cn";

import { ActiveLink } from "./active-link";
import { CloseIcon } from "./close-icon";
import { HamburgerIcon } from "./hamburger-icon";
import { HeaderHomeLink } from "./header-home-link";
import { usePathnameChange } from "./use-pathname-change";

const navItems = [
  { href: "/works", label: "WORKS" },
  { href: "/#service-menu", label: "SERVICE MENU" },
  { href: "/#news", label: "NEWS" },
  { href: "/contact", label: "CONTACT" },
] as const;

// TODO: SP版のUIは仮のもの。デザイン確認後に実装する。

export function Header() {
  const mobileMenuId = useId();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleMobileMenuItemClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (event.currentTarget.getAttribute("aria-current") === "page") {
      setMobileMenuOpen(false);
    }
  };

  usePathnameChange(() => {
    setMobileMenuOpen(false);
  });

  return (
    <header className="sticky top-0 z-10 bg-white">
      <Container className="flex h-(--height-header) items-center justify-between">
        <div className="h-hea flex items-center gap-x-3">
          <HeaderHomeLink />
          <p className="hidden translate-y-1.5 pb-0.5 text-sm font-semibold lg:inline">
            online for all brands.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-label={mobileMenuOpen ? "メニューを閉じる" : "メニューを開く"}
          aria-expanded={mobileMenuOpen}
          aria-controls={mobileMenuId}
          className="inline-flex size-10 cursor-pointer items-center justify-center text-xl transition-colors md:hidden"
        >
          {mobileMenuOpen ? (
            <CloseIcon className="[&>path]:fill-current" />
          ) : (
            <HamburgerIcon className="[&>rect]:fill-current" />
          )}
        </button>
        <nav aria-label="グローバルナビゲーション" className="hidden md:block">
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
      <div
        className={join("bg-white", !mobileMenuOpen && "hidden")}
        id={mobileMenuId}
      >
        <nav aria-label="グローバルナビゲーション">
          <ul>
            {navItems.map(({ href, label }) => (
              <li key={href}>
                <ActiveLink
                  href={href}
                  className="active:bg-gray-darkest block px-5 py-4 text-sm font-bold tracking-[0.05em] transition-colors active:text-white"
                  onClick={handleMobileMenuItemClick}
                >
                  {label}
                </ActiveLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
