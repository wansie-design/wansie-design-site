"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Fragment } from "react";

import { WansieLogo } from "./wansie-logo";

export function HeaderHomeLink() {
  const pathname = usePathname();

  // トップページは大見出しが複数あるので、ロゴをh1・大見出しをh2にする。
  // トップページ以外は大見出しが1つと認識できるので、それをh1にしてロゴはhタグを使わない。
  // 参考: デジタル庁のWebサイト
  const Component = pathname === "/" ? "h1" : Fragment;

  return (
    <Component>
      <Link href="/" className="group flex items-center gap-x-2">
        <WansieLogo aria-hidden="true" className="[&>g>path]:fill-foreground" />
        <span className="text-2xl font-bold sm:text-3xl">WANSIE DESIGN</span>
      </Link>
    </Component>
  );
}
