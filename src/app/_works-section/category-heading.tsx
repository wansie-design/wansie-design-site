import Link from "next/link";
import { type ComponentPropsWithRef, type ReactNode } from "react";

import { ViewMoreButton } from "@/features/works/view-more-button";

function leftFillNum(num: number, targetLength: number) {
  return num.toString().padStart(targetLength, "0");
}

export interface CategoryHeadingProps extends ComponentPropsWithRef<"h3"> {
  no: number;
  description: ReactNode;
  viewMoreVisible: boolean;
  viewMoreHref: string;
}

export function CategoryHeading(props: CategoryHeadingProps) {
  const { no, description, viewMoreVisible, viewMoreHref, children, ...rest } =
    props;

  return (
    <>
      <h3 {...rest}>
        <div className="flex items-center">
          <span className="font-dm-serif-text text-lg tracking-[0.1em] italic sm:text-3xl md:text-[2.125rem]">
            #{leftFillNum(no, 2)}
          </span>
          <hr className="ml-2 w-full sm:ml-4" />
        </div>
        <div className="flex items-center justify-between">
          <div className="text-xl font-bold sm:text-[1.875rem] md:text-[2.5rem]">
            {children}
          </div>
          {viewMoreVisible && (
            <ViewMoreButton
              rightIcon="arrow-right"
              as={Link}
              href={viewMoreHref}
              className="sm:hidden"
            />
          )}
        </div>
      </h3>
      <div className="mt-5 flex items-center justify-between">
        <p className="typography-body-md sm:max-w-[70%] lg:max-w-full">
          {description}
        </p>
        {viewMoreVisible && (
          <ViewMoreButton
            rightIcon="arrow-right"
            as={Link}
            href={viewMoreHref}
            className="hidden sm:inline-flex"
          />
        )}
      </div>
    </>
  );
}
