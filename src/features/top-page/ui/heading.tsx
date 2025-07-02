import { type ComponentPropsWithRef } from "react";

import { cn, join } from "@/shared/design-system/lib/cn";

export interface HeadingLv1Props extends ComponentPropsWithRef<"h2"> {
  variant: "normal" | "bordered";
}

const classNames = {
  normal: join(
    "text-3xl font-bold tracking-[0.04em] sm:text-4xl md:text-[3.25rem]",
  ),
  bordered: join(
    "text-3xl font-bold tracking-[0.04em] sm:text-4xl md:text-[3.25rem]",
    "block border-t border-t-foreground pt-4",
  ),
} as const satisfies Record<HeadingLv1Props["variant"], string>;

export function HeadingLv1(props: HeadingLv1Props) {
  const { variant, className, ...rest } = props;

  return <h2 className={cn(classNames[variant], className)} {...rest} />;
}
