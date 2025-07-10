import Link from "next/link";
import { type ReactNode } from "react";

import { cn } from "@/shared/design-system/lib/cn";
import { OutlinedButton } from "@/shared/design-system/outlined-button";

export interface WorkSummaryProps {
  className?: string;
  viewMoreVisible: boolean;
  description: ReactNode;
  viewMoreHref: string;
}

export function WorkSummary({
  className,
  viewMoreVisible,
  description,
  viewMoreHref,
}: WorkSummaryProps) {
  return (
    <>
      <div className={cn("flex items-center justify-between", className)}>
        <p className="typography-body-md sm:max-w-[70%] lg:max-w-full">
          {description}
        </p>
        {viewMoreVisible && (
          <OutlinedButton
            as={Link}
            alignType="left"
            rightIcon="arrow-right"
            className="hidden w-[100px] sm:inline-flex"
            href={viewMoreHref}
          >
            View More
          </OutlinedButton>
        )}
      </div>
      {viewMoreVisible && (
        <div className="mt-6 flex justify-end sm:hidden">
          <OutlinedButton
            as={Link}
            alignType="left"
            rightIcon="arrow-right"
            className="w-[100px]"
            href={viewMoreHref}
          >
            View More
          </OutlinedButton>
        </div>
      )}
    </>
  );
}
