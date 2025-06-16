import { type ComponentPropsWithRef, type CSSProperties } from "react";

import { cn } from "./lib/cn";

export interface PagePrimaryHeadingProps extends ComponentPropsWithRef<"h1"> {
  backgroundImgUrl?: string;
}

export function PagePrimaryHeading(props: PagePrimaryHeadingProps) {
  const {
    backgroundImgUrl,
    style: styleProp,
    className,
    children,
    ...rest
  } = props;

  const style = backgroundImgUrl
    ? ({
        "--bg-url": `url(${backgroundImgUrl})`,
        ...styleProp,
      } as CSSProperties)
    : styleProp;

  return (
    <h1
      style={style}
      // TODO: デザイントークンを利用する
      className={cn(
        backgroundImgUrl && "relative",
        "font-montserrat flex h-32 items-center justify-center indent-[0.04em] text-4xl font-bold tracking-[0.04em] text-white md:h-[250px] md:text-[3.25rem]",
        backgroundImgUrl ? "[background-image:var(--bg-url)]" : "bg-[#3B3B3B]",
        className,
      )}
      {...rest}
    >
      {backgroundImgUrl ? (
        <>
          <div className="absolute top-0 left-0 h-full w-full bg-[#848484] mix-blend-multiply" />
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
