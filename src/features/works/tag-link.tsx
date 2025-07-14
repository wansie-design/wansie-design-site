import Link from "next/link";
import { type ComponentPropsWithRef } from "react";

import { cn } from "@/shared/design-system/lib/cn";

type TagLinkVariant = "keyword" | "category";

export interface TagLinkProps extends ComponentPropsWithRef<typeof Link> {
  variant: TagLinkVariant;
}

const variantClassNames = {
  keyword: "[transition:filter_200ms] bg-gray-natural hover:brightness-95",
  category:
    "transition-colors border border-current bg-white hover:bg-gray-light",
} as const satisfies Record<TagLinkVariant, string>;

export function TagLink({ variant, className, ...rest }: TagLinkProps) {
  return (
    <Link
      className={cn(
        "text-foreground inline-flex h-6 min-w-auto cursor-pointer items-center justify-center rounded-full px-2.5 indent-[0.1em] text-[0.625rem] font-bold tracking-[0.1em] transition-colors sm:min-w-24",
        variantClassNames[variant],
        className,
      )}
      {...rest}
    />
  );
}
