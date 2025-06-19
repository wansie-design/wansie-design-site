import { type CSSProperties } from "react";

import { cn } from "@/shared/design-system/lib/cn";

function leftFillNum(num: number, targetLength: number) {
  return num.toString().padStart(targetLength, "0");
}

export interface ServiceCardItem {
  no: number;
  title: string;
  description: string;
  listItems: string[];
  titleTracking: "loose" | "normal";
  titleFontSize: "large" | "medium";
}

const titleTrackingClasses = {
  loose: cn("tracking-[0.16em]"),
  normal: "",
} as const satisfies Record<ServiceCardItem["titleTracking"], string>;

const titleFontSizeClasses = {
  large: cn("text-3xl xl:text-[2.625rem]"),
  medium: cn("text-2xl lg:text-xl xl:text-[1.6875rem]"),
} as const satisfies Record<ServiceCardItem["titleFontSize"], string>;

export interface ServiceCardGridProps {
  className?: string;
  items: ServiceCardItem[];
}

export function ServiceCardGrid({ className, items }: ServiceCardGridProps) {
  return (
    <div
      className={cn("flex flex-wrap justify-between gap-y-7", className)}
      style={{ "--gutter": "calc(var(--spacing)*4)" } as CSSProperties}
    >
      {items.map(
        ({
          no,
          title,
          description,
          listItems,
          titleFontSize,
          titleTracking,
        }) => (
          <div
            key={no}
            className={cn(
              "bg-[#F1F0EA] px-4 pt-4 pb-8 sm:px-7 sm:pt-7 sm:pb-14",
              "md:w-[calc(calc(100%/2)-calc(var(--gutter)*1))]",
              "lg:w-[calc(calc(100%/3)-calc(var(--gutter)*2))]",
            )}
          >
            <div className="relative flex h-8 items-center">
              <hr className="w-full" />
              <div
                className={cn(
                  "absolute top-[50%] left-[50%] flex h-8 w-[4.5rem] translate-x-[-50%] translate-y-[-50%]",
                  "font-dm-serif-text items-center justify-center bg-[#F1F0EA] text-xl whitespace-nowrap italic",
                )}
              >
                ( {leftFillNum(no, 2)} )
              </div>
            </div>
            <h3
              className={cn(
                "font-dm-serif-text flex h-16 items-center justify-center text-center",
                titleTrackingClasses[titleTracking],
                titleFontSizeClasses[titleFontSize],
              )}
            >
              {title}
            </h3>
            <p className="mt-3 text-sm">{description}</p>
            <ul className="mt-4 space-y-0.5">
              {listItems.map((listItem) => (
                <li
                  key={listItem}
                  className="leading-0 font-bold before:mr-1 before:text-2xl before:leading-none before:content-['■']"
                >
                  {listItem}
                </li>
              ))}
            </ul>
          </div>
        ),
      )}
    </div>
  );
}
