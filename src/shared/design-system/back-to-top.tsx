import { ArrowRight } from "lucide-react";
import type Link from "next/link";

import { UnderlineButton } from "./underline-button";

export function BackToTop({ as }: { as: "a" | typeof Link }) {
  return (
    <UnderlineButton
      as={as}
      href="/"
      className="relative inline-flex w-[160px] items-center justify-center"
      aria-label="トップページへ戻る"
    >
      <ArrowRight
        size={16}
        className="absolute top-1/2 right-0 -translate-y-1/2"
      />
      <span>BACK TO TOP</span>
    </UnderlineButton>
  );
}
