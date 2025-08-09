import { ArrowDown, ArrowRight } from "lucide-react";
import { type ElementType, type FC } from "react";

import { cn } from "@/shared/design-system/lib/cn";
import {
  UnderlineButton,
  type UnderlineButtonProps,
} from "@/shared/design-system/underline-button";

type Arrow = "right" | "down";

const icons = {
  right: ArrowRight,
  down: ArrowDown,
} as const satisfies Record<Arrow, FC>;

export type ViewMoreProps<T extends ElementType> = Omit<
  UnderlineButtonProps<T>,
  "children"
> & {
  arrow: Arrow;
};

export function ViewMore<T extends ElementType>({
  arrow,
  className,
  ...props
}: ViewMoreProps<T>) {
  const Icon = icons[arrow];

  return (
    <UnderlineButton
      className={cn("inline-flex items-center gap-x-2 sm:gap-x-4", className)}
      aria-label="もっと見る"
      {...props}
    >
      <span className="pl-[3px]">VIEW MORE</span>
      <Icon size={16} />
    </UnderlineButton>
  );
}
