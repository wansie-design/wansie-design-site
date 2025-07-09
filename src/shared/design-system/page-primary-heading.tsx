import { type CSSProperties, type ReactNode } from "react";

import { cn } from "./lib/cn";

export interface PagePrimaryHeadingProps {
  backgroundImgUrl?: string;
  className?: string;
  children: ReactNode;
}

export function PagePrimaryHeading(props: PagePrimaryHeadingProps) {
  const { backgroundImgUrl, className, children } = props;

  return (
    <h1
      style={
        backgroundImgUrl
          ? ({ "--bg-url": `url(${backgroundImgUrl})` } as CSSProperties)
          : undefined
      }
      className={cn(
        backgroundImgUrl && "relative",
        "flex h-32 items-center justify-center indent-[0.04em] text-4xl font-bold tracking-[0.04em] text-white md:h-[250px] md:text-[3.25rem]",
        backgroundImgUrl
          ? "[background-image:var(--bg-url)] bg-cover bg-center bg-no-repeat"
          : "bg-foreground",
        className,
      )}
    >
      {backgroundImgUrl ? (
        <>
          <div className="bg-gray-darkest absolute top-0 left-0 h-full w-full mix-blend-multiply" />
          <span className="absolute top-0 left-0 flex h-full w-full items-center justify-center">
            {children}
          </span>
        </>
      ) : (
        children
      )}
    </h1>
  );
}
