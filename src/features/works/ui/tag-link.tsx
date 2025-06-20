import Link from "next/link";
import { type ComponentPropsWithRef } from "react";

import { cn } from "@/shared/design-system/lib/cn";

// TODO: デザイントークンを利用する

export interface TagLinkProps extends ComponentPropsWithRef<typeof Link> {
  variant: "keyword" | "category";
}

const variantClasses = {
  keyword: cn("bg-[#D9D9D9] hover:bg-[#cbcbcb]"),
  category: cn("border border-current bg-white hover:bg-gray-100 "),
} as const satisfies Record<TagLinkProps["variant"], string>;

export function TagLink(props: TagLinkProps) {
  const { variant, className, ...rest } = props;

  return (
    <Link
      className={cn(
        "text-2xs inline-flex h-6 cursor-pointer items-center justify-center rounded-full border px-2.5 indent-[0.1em] font-bold tracking-[0.1em] text-[#000000] transition-colors",
        variantClasses[variant],
        className,
      )}
      {...rest}
    />
  );
}
