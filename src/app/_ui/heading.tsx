import { type ComponentPropsWithRef } from "react";

import { cn } from "@/shared/design-system/lib/cn";

export interface HeadingLv1Props extends ComponentPropsWithRef<"h2"> {
  variant: "normal" | "bordered";
}

const variantClassNames = {
  normal: "typography-headline-1",
  bordered: "typography-headline-1 block border-t border-t-foreground pt-4",
} as const satisfies Record<HeadingLv1Props["variant"], string>;

export function HeadingLv1(props: HeadingLv1Props) {
  const { variant, className, ...rest } = props;

  return <h2 className={cn(variantClassNames[variant], className)} {...rest} />;
}
