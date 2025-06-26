import { type ComponentPropsWithRef } from "react";

import { cn } from "@/shared/design-system/lib/cn";

// TODO: デザイントークンを利用する

export interface HeadingLv1Props extends ComponentPropsWithRef<"h2"> {
  variant: "normal" | "bordered" | "bordered lg:normal";
}

const classNames = {
  normal: cn(
    "text-3xl font-bold tracking-[0.04em] sm:text-4xl md:text-[3.25rem]",
  ),
  bordered: cn(
    "text-3xl font-bold tracking-[0.04em] sm:text-4xl md:text-[3.25rem]",
    "block border-t border-t-[#000000] pt-4",
  ),
  "bordered lg:normal": cn(
    "text-3xl font-bold tracking-[0.04em] sm:text-4xl md:text-[3.25rem]",
    "block border-t border-t-[#000000] pt-4",
    "lg:inline lg:border-t-0 lg:pt-0",
  ),
} as const satisfies Record<HeadingLv1Props["variant"], string>;

export function HeadingLv1(props: HeadingLv1Props) {
  const { variant, className, ...rest } = props;

  return <h2 className={cn(classNames[variant], className)} {...rest} />;
}
