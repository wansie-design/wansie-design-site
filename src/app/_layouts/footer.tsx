import Image from "next/image";
import Link from "next/link";

import { Container } from "@/shared/design-system/container";
import { IDS } from "@/shared/id";

import { WansieLogo } from "./header/wansie-logo";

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
    <div className="bg-[#111] pt-16 pb-6 text-white md:pt-24">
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
          className="mt-16 block text-white outline-current transition-colors hover:text-white/80 md:mt-28"
        >
          {/* ヘッダーと同じロゴ（丸いマーク＋WANSIE DESIGN）を大きく */}
          <p className="flex items-center gap-x-[0.18em] text-[clamp(2.25rem,9vw,11rem)] leading-none font-bold tracking-[-0.03em] uppercase">
            <WansieLogo
              aria-hidden="true"
              className="size-[0.9em] shrink-0 [&>g>path]:fill-white"
            />
            <span>Wansie design</span>
          </p>
          <p className="mt-4 text-sm md:text-base">
            bring power to your brands.
          </p>
        </Link>

        <div className="mt-16 flex items-center gap-x-8 gap-y-5 max-sm:flex-col max-sm:items-start sm:gap-x-12 md:mt-20">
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
        <p className="mt-10 text-xs text-white/70 md:mt-14">
          &copy; mid inc. All rights reserved.
        </p>
      </Container>
    </div>
  );
}
