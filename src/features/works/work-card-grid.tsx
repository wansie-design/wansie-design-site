"use client";

import { type ComponentPropsWithRef } from "react";

import { cn } from "@/shared/design-system/lib/cn";

export interface WorkCardGridProps extends ComponentPropsWithRef<"div"> {
  column: "md:2 lg:3" | "lg:3";
}

const columnClassNames = {
  "md:2 lg:3":
    "md:grid md:grid-cols-2 md:gap-x-4 md:gap-y-10 lg:grid-cols-3 lg:gap-x-4 lg:gap-y-12",
  "lg:3": "lg:grid lg:grid-cols-3 lg:gap-x-4 lg:gap-y-12",
} as const satisfies Record<WorkCardGridProps["column"], string>;

export function WorkCardGrid(props: WorkCardGridProps) {
  const { column, className, ...rest } = props;
  return (
    <div
      className={cn(
        "flex flex-col gap-y-8",
        columnClassNames[column],
        className,
      )}
      {...rest}
    />
  );
}
