"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { type ComponentPropsWithRef } from "react";

export type ActiveLinkProps = Omit<
  ComponentPropsWithRef<typeof Link>,
  "aria-current"
>;

/**
 * `href`の値が`usePathname()`の返り値と一致するとき、`aria-current="page"`がセットされる`Link`のラッパー。
 */
export function ActiveLink(props: ActiveLinkProps) {
  const { href, ...restProps } = props;
  const pathname = usePathname();
  const active = href === pathname;

  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      {...restProps}
    />
  );
}
