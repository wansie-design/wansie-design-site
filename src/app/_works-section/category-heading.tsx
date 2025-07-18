import Link from "next/link";
import { type ComponentPropsWithRef, type ReactNode } from "react";

import { ViewMoreButton } from "@/features/works/view-more-button";

export interface CategoryHeadingProps extends ComponentPropsWithRef<"h3"> {
  description: ReactNode;
  viewMoreHref: string;
}

export function CategoryHeading(props: CategoryHeadingProps) {
  const { description, viewMoreHref, children, ...rest } = props;

  return (
    <>
      <h3 {...rest}>
        <div className="flex items-center justify-between">
          <div className="text-xl font-bold sm:text-[1.875rem] md:text-[2.5rem]">
            {children}
          </div>
          <ViewMoreButton
            rightIcon="arrow-right"
            as={Link}
            href={viewMoreHref}
            className="sm:hidden"
          />
        </div>
      </h3>
      <div className="mt-5 flex items-center justify-between">
        <p className="typography-body-md sm:max-w-[70%] lg:max-w-full">
          {description}
        </p>
        <ViewMoreButton
          rightIcon="arrow-right"
          as={Link}
          href={viewMoreHref}
          className="hidden sm:inline-flex"
        />
      </div>
    </>
  );
}
