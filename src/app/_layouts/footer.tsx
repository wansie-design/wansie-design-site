import Image from "next/image";
import Link from "next/link";

import { Container } from "@/shared/design-system/container";
import { IDS } from "@/shared/id";

const primaryNavItems = [
  { href: "/works", label: "Works" },
  { href: `/#${IDS.serviceMenu}`, label: "Service menu" },
  { href: `/#${IDS.news}`, label: "News" },
  { href: "/contact", label: "Contact" },
] as const;

const secondaryNavItems = [
  { href: "/company", label: "会社概要" },
  { href: "https://mid-group.jp/news/privacy", label: "プライバシーポリシー" },
] as const;

function PrimaryNavLink({ href, label }: { href: string; label: string }) {
  return (
    <Link
      className="inline-flex h-8 items-center text-sm font-bold tracking-[0.05em] text-white uppercase outline-current transition-colors hover:text-white/70 active:text-white/70"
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
            <p className="text-2xl font-bold uppercase md:text-3xl">
              Wansie design
            </p>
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
        <div className="mt-11 flex items-center justify-center gap-x-8 gap-y-5 max-sm:flex-col sm:gap-x-12">
          <a
            href="https://studio.design/ja/experts/experts/mid-group"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Studio Experts（外部サイト）"
            className="block outline-current transition-opacity hover:opacity-70 active:opacity-70"
          >
            <Image
              src="/images/footer/studio-experts-dark.webp"
              alt="Studio Experts"
              width={2048}
              height={400}
              className="h-9 w-auto md:h-10"
            />
          </a>
          <div className="relative size-24 shrink-0 overflow-hidden rounded bg-white">
            <Image
              src="/images/footer/privacy-mark.webp"
              alt="プライバシーマーク（登録番号 10825309）"
              width={1200}
              height={630}
              className="absolute max-w-none"
              style={{ width: "230.77%", left: "-65.38%", top: "-11.54%" }}
            />
          </div>
        </div>
        <p className="mt-8 text-center text-xs text-white">
          &copy; mid inc. All rights reserved.
        </p>
      </Container>
    </div>
  );
}
