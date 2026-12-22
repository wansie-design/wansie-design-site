import Image from "next/image";
import { type ReactNode } from "react";

import { cn } from "./lib/cn";

export interface PagePrimaryHeadingProps {
  backgroundImgUrls?: { "@1x": `/${string}.png`; "@2x": `/${string}.png` };
  className?: string;
  children: ReactNode;
}

export function PagePrimaryHeading(props: PagePrimaryHeadingProps) {
  const { backgroundImgUrls, className, children } = props;

  return (
    <h1
      className={cn(
        backgroundImgUrls && "relative overflow-hidden",
        "m-title flex h-32 items-center justify-center indent-[0.04em] text-4xl font-bold tracking-[0.04em] text-white uppercase md:h-[250px] md:text-[3.25rem]",
        !backgroundImgUrls && "bg-foreground",
        className,
      )}
    >
      {backgroundImgUrls ? (
        <>
          {/* next/image：画面の幅に合わせた軽い画像（WebP/AVIF）を配信する。元は大きい@2xのPNGを使う */}
          <Image
            src={backgroundImgUrls["@2x"]}
            alt=""
            fill
            quality={70}
            sizes="100vw"
            className="object-cover object-center"
          />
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
