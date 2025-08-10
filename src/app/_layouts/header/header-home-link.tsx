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
      <Link href="/" className="flex items-center gap-x-2">
        <WansieLogo
          aria-hidden="true"
          className="[&>g>path]:fill-foreground size-[30px] sm:size-[42px]"
        />
        <span className="text-xl font-bold uppercase sm:text-3xl">
          Wansie design
        </span>
      </Link>
    </Component>
  );
}
