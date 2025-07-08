"use client";

import { type ReactNode } from "react";

import { cn } from "@/shared/design-system/lib/cn";
import { useNotTouchable } from "@/shared/utility/touchable";

export interface TagButtonGridProps {
  label: string;
  children: ReactNode;
  className?: string;
  toggleContainerClassName?: string;
}

export function TagButtonGrid({
  label,
  children,
  className,
  toggleContainerClassName,
}: TagButtonGridProps) {
  const notTouchable = useNotTouchable();

  return (
    <div
      className={cn("flex flex-col gap-y-1 md:flex-row md:gap-y-0", className)}
    >
      <div className="inline-block -translate-y-px font-bold md:shrink-0 md:basis-28">
        {label}
      </div>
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
