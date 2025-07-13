import { type ComponentPropsWithRef } from "react";

import { HideScrollbarOnTouchable } from "@/shared/design-system/hide-scrollbar-on-touchable";
import { cn } from "@/shared/design-system/lib/cn";

const startMarginClassName = "*:first:ml-5";

const endMarginClassName =
  "*:last:relative *:last:after:absolute *:last:after:top-0 *:last:after:-right-5 *:last:after:h-full *:last:after:w-5 *:last:after:content-['']";

export function WorkCardContainer({
  className,
  children,
  ...rest
}: ComponentPropsWithRef<"div">) {
  return (
    <HideScrollbarOnTouchable
      className={cn(
        "flex space-x-3 overflow-x-auto pb-3 *:w-[75%] *:shrink-0 md:*:w-[60%]",
        `-mx-5 ${startMarginClassName} ${endMarginClassName}`,
        "md:mx-0 *:md:first:ml-0 md:*:last:after:hidden",
        "lg:grid lg:w-auto lg:grid-cols-3 lg:gap-x-4 lg:space-x-0 lg:gap-y-12 lg:*:w-auto",
        className,
      )}
      {...rest}
    >
      {children}
    </HideScrollbarOnTouchable>
  );
}
