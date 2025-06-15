import Link from "next/link";
import { type ComponentPropsWithRef } from "react";

import { Container } from "@/shared/design-system/container";
import { cn } from "@/shared/design-system/lib/cn";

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
      // TODO: font familyをMont（あるいはその他）にする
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
      // TODO: デザイントークンを利用する
      className="inline-flex h-6 items-center text-xs font-medium text-[#D9D9D9] underline-offset-4 outline-current hover:underline"
      href={href}
    >
      {label}
    </Link>
  );
}

export type FooterProps = Omit<ComponentPropsWithRef<"footer">, "children">;

export function Footer(props: FooterProps) {
  const { className, ...rest } = props;

  return (
    <footer
      // TODO: デザイントークンを利用する
      className={cn("bg-[#676565] pt-8 pb-7 md:pt-[4.5rem]", className)}
      {...rest}
    >
      <Container>
        <div className="sm:flex sm:justify-between lg:items-center">
          <div className="text-white">
            {/* TODO: font familyをMont（あるいはその他）にする */}
            <p className="text-3xl font-bold">WANSIE DESIGN</p>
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
        <p className="text-2xs mt-11 text-center text-white">
          &copy; mid inc. All rights reserved.
        </p>
      </Container>
    </footer>
  );
}
