import { type ReactNode, type RefObject, useId } from "react";

import { HideScrollbarOnTouchable } from "@/shared/design-system/hide-scrollbar-on-touchable";
import { cn } from "@/shared/design-system/lib/cn";

export interface TagToggleGroupProps {
  label: string;
  children: ReactNode;
  className?: string;
  scrollContainerClassName?: string;
  scrollContainerRef?: RefObject<HTMLDivElement | null>;
}

export function TagToggleGroup({
  label,
  children,
  className,
  scrollContainerClassName,
  scrollContainerRef,
}: TagToggleGroupProps) {
  const id = useId();

  return (
    <div
      role="group"
      dir="ltr"
      aria-labelledby={id}
      className={cn("flex", className)}
    >
      <label
        id={id}
        className="sr-only inline-block shrink-0 basis-[100px] -translate-y-px font-bold sm:not-sr-only"
      >
        {label}
      </label>
      <HideScrollbarOnTouchable
        className={cn(
          "space-x-1.5 overflow-x-auto whitespace-nowrap lg:space-x-2.5",
          "sm:flex sm:flex-wrap sm:gap-y-1.5 sm:overflow-x-visible sm:whitespace-normal",
          scrollContainerClassName,
        )}
        ref={scrollContainerRef}
      >
        {children}
      </HideScrollbarOnTouchable>
    </div>
  );
}
