import Image from "next/image";
import Link from "next/link";
import { type ComponentPropsWithRef, type FC } from "react";

import { Container } from "@/shared/design-system/container";
import { cn, join } from "@/shared/design-system/lib/cn";

import { WansieTextLogo } from "./wansie-text-logo";
import { WansieUniformTextLogo } from "./wansie-uniform-text-logo";

// Top Footer
// ----------------------------------------

interface ImageLinkCardProps {
  href: string;
  labelClassName: string;
  srOnlyLabel: string;
  LogoComponent: FC<{ className?: string }>;
  imgSrc: string;
  children: string;
}

function ImageLinkCard({
  href,
  labelClassName,
  srOnlyLabel,
  LogoComponent,
  imgSrc,
  children,
}: ImageLinkCardProps) {
  return (
    <div className="max-w-[457px]">
      <a
        target="_blank"
        className="group block text-white outline-white"
        href={href}
      >
        <div
          className={cn(
            "flex h-[70px] items-center justify-center sm:h-[90px]",
            labelClassName,
          )}
        >
          <div className="sr-only">{srOnlyLabel}</div>
          <LogoComponent
            className="[transform:scaleX(0.7)_scaleY(0.7))] lg:[transform:scaleX(1)_scaleY(1))]"
            aria-hidden="true"
          />
        </div>
        <div className="relative h-[150px] overflow-hidden sm:h-[200px]">
          <Image
            className={join(
              "object-cover",
              "transition-transform duration-500 ease-out group-hover:transform-[scale(1.08)]",
            )}
            alt=""
            src={imgSrc}
            fill
          />
        </div>
      </a>
      <p className="typography-body-md mt-3.5 text-white">{children}</p>
    </div>
  );
}

function TopFooter() {
  return (
    <div className="bg-foreground py-12 md:py-28">
      <Container>
        <h2 className="typography-headline-2 text-center text-white">
          OUR OTHER SERVICE
        </h2>
        <div
          className={join(
            "mx-auto mt-6 flex flex-col items-center gap-y-8",
            "md:mt-11 md:max-w-[968px] md:flex-row md:justify-between md:gap-x-8 md:gap-y-0",
          )}
        >
          <ImageLinkCard
            href="https://store.wansie.tokyo/"
            labelClassName="bg-white"
            srOnlyLabel="Wansie Design"
            LogoComponent={WansieTextLogo}
            imgSrc="/images/wansie-link-thumbnail@2x.png"
          >
            サービスビジョンやサービスの強み説明などが入ります。サービスビジョンやサービスの強み説明などが入ります。
          </ImageLinkCard>
          <ImageLinkCard
            href="https://store.wansie.tokyo/"
            labelClassName="bg-[#111]"
            srOnlyLabel="Wansie Uniform"
            LogoComponent={WansieUniformTextLogo}
            imgSrc="/images/wansie-uniform-link-thumbnail@2x.png"
          >
            サービスビジョンやサービスの強み説明などが入ります。サービスビジョンやサービスの強み説明などが入ります。
          </ImageLinkCard>
        </div>
      </Container>
    </div>
  );
}

// Bottom Footer
// ----------------------------------------

const primaryNavItems = [
  { href: "/works", label: "WORKS" },
  { href: "/#service-menu", label: "SERVICE MENU" },
  { href: "/#news", label: "NEWS" },
  { href: "/contact", label: "CONTACT" },
] as const;

const secondaryNavItems = [
  { href: "/company", label: "会社概要" },
  { href: "/privacy-policy", label: "プライバシーポリシー" },
] as const;

function PrimaryNavLink({ href, label }: { href: string; label: string }) {
  return (
    <Link
      className="inline-flex h-6 items-center text-sm font-bold tracking-[0.05em] text-white underline-offset-4 outline-current hover:underline"
      href={href}
    >
      {label}
    </Link>
  );
}

function SecondaryNavLink({ href, label }: { href: string; label: string }) {
  return (
    <Link
      className="text-gray-natural inline-flex h-6 items-center text-xs font-medium underline-offset-4 outline-current hover:underline"
      href={href}
    >
      {label}
    </Link>
  );
}

function BottomFooter() {
  return (
    <div className="bg-[#676565] pt-8 pb-7 md:pt-[4.5rem]">
      <Container>
        <div className="sm:flex sm:justify-between lg:items-center">
          <div className="text-white">
            <p className="text-2xl font-bold md:text-3xl">WANSIE DESIGN</p>
            <p className="mt-1 text-sm">online for all brands.</p>
          </div>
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
        <p className="mt-11 text-center indent-[0.1em] text-xs tracking-[0.07em] text-white">
          &copy; mid inc. All rights reserved.
        </p>
      </Container>
    </div>
  );
}

// Total Footer
// ----------------------------------------

export function Footer(
  props: Omit<ComponentPropsWithRef<"footer">, "children">,
) {
  return (
    <footer {...props}>
      <TopFooter />
      <BottomFooter />
    </footer>
  );
}
