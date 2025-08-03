import { type ReactNode } from "react";

import { HideScrollbarOnTouchable } from "@/shared/design-system/hide-scrollbar-on-touchable";
import { cn, join } from "@/shared/design-system/lib/cn";

export interface TagLinkGridProps {
  label: string;
  children: ReactNode;
  className?: string;
  scrollContainerClassName?: string;
}

export function TagLinkGrid({
  label,
  children,
  className,
  scrollContainerClassName,
}: TagLinkGridProps) {
  return (
    <div className={cn("flex", className)}>
      <div
        id="id"
        className={join(
          "inline-block shrink-0 basis-28 -translate-y-px font-bold",
          "sr-only sm:not-sr-only",
        )}
      >
        {label}
      </div>
      <HideScrollbarOnTouchable
        className={cn(
          "space-x-1.5 overflow-x-auto whitespace-nowrap lg:space-x-2.5",
          "sm:flex sm:flex-wrap sm:gap-y-1.5 sm:overflow-x-visible sm:whitespace-normal",
          scrollContainerClassName,
        )}
      >
        {children}
      </HideScrollbarOnTouchable>
    </div>
  );
}
