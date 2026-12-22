import { type ComponentPropsWithRef } from "react";

import { cn } from "@/shared/design-system/lib/cn";

export interface HeadingLv1Props extends ComponentPropsWithRef<"h2"> {
  variant: "normal" | "bordered";
}

const variantClassNames = {
  normal:
    "m-rise text-[clamp(2.5rem,6vw,5.5rem)] leading-none font-medium tracking-[-0.045em]",
  bordered:
    "m-line m-plus block border-t border-t-foreground pt-4 text-[clamp(2.5rem,6vw,5.5rem)] leading-none font-medium tracking-[-0.045em]",
} as const satisfies Record<HeadingLv1Props["variant"], string>;

export function HeadingLv1(props: HeadingLv1Props) {
  const { variant, className, ...rest } = props;

  return <h2 className={cn(variantClassNames[variant], className)} {...rest} />;
}
