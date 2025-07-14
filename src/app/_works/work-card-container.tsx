import { type ComponentPropsWithRef } from "react";

import { HideScrollbarOnTouchable } from "@/shared/design-system/hide-scrollbar-on-touchable";
import { cn } from "@/shared/design-system/lib/cn";

export function WorkCardContainer({
  className,
  ...rest
}: ComponentPropsWithRef<"div">) {
  return (
    <HideScrollbarOnTouchable
      className={cn(
        "flex space-x-3 overflow-x-auto pb-3 *:w-[85%] *:shrink-0 md:*:w-[60%]",
        "-mx-(--side-space) px-(--side-space) md:mx-0 md:px-0",
        "lg:grid lg:w-auto lg:grid-cols-3 lg:gap-x-4 lg:space-x-0 lg:gap-y-12 lg:overflow-x-visible lg:*:w-auto",
        className,
      )}
      {...rest}
    />
  );
}
