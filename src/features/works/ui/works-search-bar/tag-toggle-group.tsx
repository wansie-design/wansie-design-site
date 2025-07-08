"use client";

import { type ReactNode, useId } from "react";

import { cn } from "@/shared/design-system/lib/cn";
import { useNotTouchable } from "@/shared/utility/touchable";

export interface TagToggleGroupProps {
  label: string;
  children: ReactNode;
  className?: string;
  toggleContainerClassName?: string;
}

export function TagToggleGroup({
  label,
  children,
  className,
  toggleContainerClassName,
}: TagToggleGroupProps) {
  const id = useId();
  const notTouchable = useNotTouchable();

  return (
    <div
      role="group"
      dir="ltr"
      aria-labelledby={id}
      className={cn("flex", className)}
    >
      <label
        id={id}
        className="sr-only inline-block shrink-0 basis-28 -translate-y-px font-bold sm:not-sr-only"
      >
        {label}
      </label>
      <div
        className={cn(
          "space-x-1.5 overflow-x-auto whitespace-nowrap lg:space-x-2.5",
          "sm:flex sm:flex-wrap sm:gap-y-1.5 sm:overflow-x-visible sm:whitespace-normal",
          !notTouchable && "scroll-hidden",
          toggleContainerClassName,
        )}
      >
        {children}
      </div>
    </div>
  );
}
