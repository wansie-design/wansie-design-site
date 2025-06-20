import { type ReactNode } from "react";

import { cn } from "@/shared/design-system/lib/cn";
import { OutlinedButton } from "@/shared/design-system/outlined-button";

export function WorkSummary({
  description,
  className,
}: {
  description: ReactNode;
  className?: string;
}) {
  return (
    <>
      <div className={cn("flex items-center justify-between", className)}>
        <p className="text-sm tracking-[0.1em] sm:max-w-[70%] lg:max-w-full">
          {description}
        </p>
        <OutlinedButton
          alignType="left"
          rightIcon="arrow-right"
          className="hidden sm:inline-flex"
        >
          View More
        </OutlinedButton>
      </div>
      <div className="mt-6 flex justify-end sm:hidden">
        <OutlinedButton alignType="left" rightIcon="arrow-right">
          View More
        </OutlinedButton>
      </div>
    </>
  );
}
