import { type ElementType } from "react";

import { type ComponentPropsWithAs } from "@/shared/design-system/lib/as-prop";
import { cn } from "@/shared/design-system/lib/cn";

type TagLinkVariant = "keyword" | "category";

export type TagLinkProps<T extends ElementType> = ComponentPropsWithAs<
  T,
  "a"
> & {
  variant: TagLinkVariant;
};

const variantClassNames = {
  keyword: "[transition:filter_200ms] bg-gray-natural hover:brightness-95",
  category:
    "transition-colors border border-current bg-white hover:bg-gray-light",
} as const satisfies Record<TagLinkVariant, string>;

export function TagLink<T extends ElementType>(props: TagLinkProps<T>) {
  const { as: Comp = "a", className, variant, ...rest } = props;

  return (
    <Comp
      className={cn(
        "text-foreground inline-flex h-6 min-w-auto cursor-pointer items-center justify-center rounded-full px-2.5 indent-[0.1em] text-[0.625rem] font-bold tracking-[0.1em] transition-colors sm:min-w-24",
        variantClassNames[variant],
        className,
      )}
      {...rest}
    />
  );
}
