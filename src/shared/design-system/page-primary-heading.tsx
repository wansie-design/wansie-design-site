import { type CSSProperties, type ReactNode } from "react";

import { cn, join } from "./lib/cn";
import styles from "./page-primary-heading.module.css";

export interface PagePrimaryHeadingProps {
  backgroundImgUrls?: { "@1x": `/${string}.png`; "@2x": `/${string}.png` };
  className?: string;
  children: ReactNode;
}

export function PagePrimaryHeading(props: PagePrimaryHeadingProps) {
  const { backgroundImgUrls, className, children } = props;

  return (
    <h1
      style={
        backgroundImgUrls
          ? ({
              "--bg-url-1x": `url(${backgroundImgUrls["@1x"]})`,
              "--bg-url-2x": `url(${backgroundImgUrls["@2x"]})`,
            } as CSSProperties)
          : undefined
      }
      className={cn(
        backgroundImgUrls && "relative",
        "flex h-32 items-center justify-center indent-[0.04em] text-4xl font-bold tracking-[0.04em] text-white uppercase md:h-[250px] md:text-[3.25rem]",
        backgroundImgUrls
          ? join("bg-cover bg-center bg-no-repeat", styles.bgImage)
          : "bg-foreground",
        className,
      )}
    >
      {backgroundImgUrls ? (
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
