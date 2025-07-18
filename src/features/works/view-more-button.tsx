import { type ElementType } from "react";

import { cn } from "@/shared/design-system/lib/cn";
import {
  OutlinedButton,
  type OutlinedButtonProps,
} from "@/shared/design-system/outlined-button";

export type ViewMoreButtonProps<T extends ElementType = ElementType> = Omit<
  OutlinedButtonProps<T>,
  "alignType" | "children" | "aria-label"
>;

export function ViewMoreButton<T extends ElementType = ElementType>({
  className,
  ...props
}: ViewMoreButtonProps<T>) {
  return (
    <OutlinedButton
      alignType="left"
      className={cn("w-[94px] sm:w-[100px]", className)}
      {...props}
      aria-label="もっと見る"
    >
      View More
    </OutlinedButton>
  );
}
