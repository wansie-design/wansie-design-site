"use client";

import { ChevronDown, ChevronUp } from "lucide-react";
import { useId, useState } from "react";

import { Container } from "@/shared/design-system/container";
import { join } from "@/shared/design-system/lib/cn";

import { ActiveLink } from "./active-link";
import { HeaderHomeLink } from "./header-home-link";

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

  return (
    <header>
      <Container className="flex h-20 items-center justify-between">
        <div className="flex items-center gap-x-3">
          <HeaderHomeLink />
          <p className="hidden translate-y-1.5 pb-0.5 text-sm font-semibold lg:inline">
            online for all brands.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-label={mobileMenuOpen ? "メニューを開く" : "メニューを閉じる"}
          aria-expanded={mobileMenuOpen}
          aria-controls={mobileMenuId}
          className="inline-flex h-10 w-10 cursor-pointer items-center justify-center bg-gray-800 text-xl text-white md:hidden"
        >
          {mobileMenuOpen ? <ChevronUp /> : <ChevronDown />}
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
        className={join("bg-gray-100", mobileMenuOpen ? "block" : "hidden")}
        id={mobileMenuId}
      >
        <nav aria-label="グローバルナビゲーション">
          <ul>
            {navItems.map(({ href, label }) => (
              <li key={href}>
                <ActiveLink
                  href={href}
                  className="block px-5 py-4 text-sm font-bold tracking-[0.05em] active:bg-gray-200"
                  onClick={() => setMobileMenuOpen(false)}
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
