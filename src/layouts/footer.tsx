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

export type FooterProps = Omit<ComponentPropsWithRef<"footer">, "children">;

export function Footer(props: FooterProps) {
  const { className, ...rest } = props;

  return (
    <footer
      // TODO: デザイントークンを利用する
      className={cn("flex bg-[#676565] pt-[4.5rem] pb-7", className)}
      {...rest}
    >
      <Container>
        <div className="flex items-center justify-between">
          <div className="text-white">
            {/* TODO: font familyをMont（あるいはその他）にする */}
            <p className="text-3xl font-bold">WANSIE DESIGN</p>
            <p className="mt-1 text-sm">online for all brands.</p>
          </div>
          <ul className="flex items-center gap-x-8">
            {primaryNavItems.map(({ href, label }) => (
              <li key={href}>
                {/* TODO: デザイントークンを利用する */}
                <Link
                  className="inline-flex h-6 items-center text-sm font-bold text-white underline-offset-4 hover:underline"
                  href={href}
                >
                  {label}
                </Link>
              </li>
            ))}
            {secondaryNavItems.map(({ href, label }) => (
              <li key={href}>
                {/* TODO: デザイントークンを利用する */}
                <Link
                  className="inline-flex h-6 items-center text-xs font-medium text-[#D9D9D9] underline-offset-4 hover:underline"
                  href={href}
                >
                  {label}
                </Link>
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
