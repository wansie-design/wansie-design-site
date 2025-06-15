import { type ComponentPropsWithRef } from "react";

import { cn } from "@/shared/design-system/lib/cn";

export interface HeadingLv1Props extends ComponentPropsWithRef<"h1"> {
  /**
   * @default false
   */
  bordered?: boolean;
}

export function HeadingLv1(props: HeadingLv1Props) {
  const { bordered = false, className, ...rest } = props;

  return (
    <h1
      // TODO: デザイントークンを利用する
      className={cn(
        "font-montserrat text-[3.25rem] font-bold tracking-[0.04em]",
        bordered && "block border-t border-t-[#000000] pt-4",
        className,
      )}
      {...rest}
    />
  );
}
