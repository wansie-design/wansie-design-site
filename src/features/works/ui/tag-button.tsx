import { type ElementType } from "react";

import { type ComponentPropsWithAs } from "@/shared/design-system/lib/as-prop";
import { cn, join } from "@/shared/design-system/lib/cn";

type TagButtonVariant = "keyword" | "category";

export type TagButtonProps<T extends ElementType> = ComponentPropsWithAs<
  T,
  "button"
> & {
  variant: TagButtonVariant;
};

const variantClasses = {
  keyword: join(
    "[transition:filter_200ms] bg-gray-natural hover:brightness-95",
  ),
  category: join(
    "transition-colors border border-current bg-white hover:bg-gray-light",
  ),
} as const satisfies Record<TagButtonVariant, string>;

export function TagButton<T extends ElementType>(props: TagButtonProps<T>) {
  const { as: Comp = "button", variant, className, ...rest } = props;

  return (
    <Comp
      className={cn(
        "text-foreground inline-flex h-6 min-w-24 cursor-pointer items-center justify-center rounded-full px-2.5 indent-[0.1em] text-[0.625rem] font-bold tracking-[0.1em] transition-colors",
        variantClasses[variant],
        className,
      )}
      {...rest}
    />
  );
}
