import Link from "next/link";

import { Container } from "@/shared/design-system/container";
import { IDS } from "@/shared/id";

import { WansieLogo } from "./header/wansie-logo";

const primaryNavItems = [
  { href: "/works", label: "Works" },
  { href: "/columns", label: "Column" },
  { href: `/#${IDS.serviceMenu}`, label: "Service menu" },
  { href: `/#${IDS.news}`, label: "News" },
  { href: "/company", label: "Company" },
  { href: "/contact", label: "Contact" },
] as const;

const secondaryNavItems = [
  { href: "https://mid-group.jp/", label: "株式会社mid ↗" },
  { href: "https://mid-group.jp/news/privacy", label: "プライバシーポリシー" },
] as const;

function NavLink({
  href,
  label,
  secondary,
}: {
  href: string;
  label: string;
  secondary?: boolean;
}) {
  return (
    <Link
      className={
        secondary
          ? "inline-flex h-8 items-center text-xs font-medium text-white/60 outline-current transition-colors hover:text-white"
          : "inline-flex h-8 items-center text-xs font-bold tracking-[0.12em] text-white uppercase outline-current transition-colors hover:text-white/60"
      }
      href={href}
    >
      {label}
    </Link>
  );
}

// フッター：黒い面に、罫線・小さなナビ・巨大なワードマーク（A24・burocratik を参考にした構成）
export function Footer() {
  return (
    <div data-dark className="bg-[#111] pt-16 pb-6 text-white md:pt-24">
      <Container wide>
        <div className="m-plus flex flex-col gap-y-2 border-t border-t-white/50 pt-3 sm:flex-row sm:justify-between">
          <ul className="flex flex-wrap gap-x-6">
            {primaryNavItems.map(({ href, label }) => (
              <li key={href}>
                <NavLink href={href} label={label} />
              </li>
            ))}
          </ul>
          <ul className="flex flex-wrap gap-x-6">
            {secondaryNavItems.map(({ href, label }) => (
              <li key={href}>
                <NavLink href={href} label={label} secondary />
              </li>
            ))}
          </ul>
        </div>

        <Link
          href="/"
          className="@container mt-16 block text-white outline-current transition-colors hover:text-white/80 md:mt-28"
        >
          {/* ヘッダーと同じロゴ（丸いマーク＋WANSIE DESIGN）を大きく */}
          <p className="flex items-center gap-x-[0.18em] text-[clamp(1.75rem,10.4cqw,14rem)] leading-none font-bold tracking-[-0.03em] uppercase">
            <WansieLogo
              aria-hidden="true"
              className="size-[0.9em] shrink-0 [&>g>path]:fill-white"
            />
            <span className="whitespace-nowrap">Wansie design</span>
          </p>
          <p className="mt-4 text-sm md:text-base">
            bring power to your brands.
          </p>
        </Link>

        <p className="mt-16 text-xs text-white/70 md:mt-24">
          &copy; mid inc. All rights reserved.
        </p>
      </Container>
    </div>
  );
}
