import Link from "next/link";

import { Container } from "@/shared/design-system/container";
import { IDS } from "@/shared/id";

const primaryNavItems = [
  { href: "/works", label: "WORKS" },
  { href: `/#${IDS.serviceMenu}`, label: "SERVICE MENU" },
  { href: `/#${IDS.news}`, label: "NEWS" },
  { href: "/contact", label: "CONTACT" },
] as const;

const secondaryNavItems = [
  { href: "/company", label: "会社概要" },
  { href: "/privacy-policy", label: "プライバシーポリシー" },
] as const;

function PrimaryNavLink({ href, label }: { href: string; label: string }) {
  return (
    <Link
      className="inline-flex h-8 items-center text-sm font-bold tracking-[0.05em] text-white outline-current transition-colors hover:text-white/70 active:text-white/70"
      // className="inline-flex h-6 items-center text-sm font-bold tracking-[0.05em] text-white underline-offset-4 outline-current hover:underline"
      href={href}
    >
      {label}
    </Link>
  );
}

function SecondaryNavLink({ href, label }: { href: string; label: string }) {
  return (
    <Link
      className="text-gray-natural hover:text-gray-natural/70 active:text-gray-natural/70 inline-flex h-8 items-center text-xs font-medium outline-current transition-colors"
      // className="text-gray-natural inline-flex h-6 items-center text-xs font-medium underline-offset-4 outline-current hover:underline"
      href={href}
    >
      {label}
    </Link>
  );
}

export function Footer() {
  return (
    <div className="bg-[#676565] pt-8 pb-7 md:pt-[4.5rem]">
      <Container>
        <div className="sm:flex sm:justify-between lg:items-center">
          <Link
            href="/"
            className="text-white outline-current transition-colors hover:text-white/80 active:text-white/80"
          >
            <p className="text-2xl font-bold md:text-3xl">WANSIE DESIGN</p>
            <p className="mt-1 text-sm">bring power to your brands.</p>
          </Link>
          <div className="mt-8 flex gap-x-10 sm:mt-0 lg:hidden">
            <ul className="flex flex-col gap-y-1.5">
              {primaryNavItems.map(({ href, label }) => (
                <li key={href}>
                  <PrimaryNavLink href={href} label={label} />
                </li>
              ))}
            </ul>
            <ul className="flex flex-col gap-y-1.5">
              {secondaryNavItems.map(({ href, label }) => (
                <li key={href}>
                  <SecondaryNavLink href={href} label={label} />
                </li>
              ))}
            </ul>
          </div>
          <ul className="hidden lg:flex lg:items-center lg:gap-x-7">
            {primaryNavItems.map(({ href, label }) => (
              <li key={href}>
                <PrimaryNavLink href={href} label={label} />
              </li>
            ))}
            {secondaryNavItems.map(({ href, label }) => (
              <li key={href}>
                <SecondaryNavLink href={href} label={label} />
              </li>
            ))}
          </ul>
        </div>
        <p className="mt-11 text-center text-xs text-white">
          &copy; mid inc. All rights reserved.
        </p>
      </Container>
    </div>
  );
}
