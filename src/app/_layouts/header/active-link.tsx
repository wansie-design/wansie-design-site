"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { type ComponentPropsWithRef, useEffect, useState } from "react";

function useHash() {
  const [hash, setHash] = useState("");

  useEffect(() => {
    setHash(window.location.hash);
  }, []);

  return hash;
}

/**
 * `href`の値が現在のURLと一致するとき、`aria-current="page"`がセットされる`Link`のラッパー。
 */
export function ActiveLink(
  props: Omit<ComponentPropsWithRef<typeof Link>, "aria-current">,
) {
  const { href, ...restProps } = props;
  const pathname = usePathname();
  const hash = useHash();
  const fullPathname = hash ? `${pathname}${hash}` : pathname;

  const active = fullPathname === pathname;

  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      {...restProps}
    />
  );
}
