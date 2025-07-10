import { cn, join } from "@/shared/design-system/lib/cn";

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

const titleTrackingClassNames = {
  loose: "tracking-[0.16em] indent-[0.16em]",
  normal: "",
} as const satisfies Record<ServiceCardItem["titleTracking"], string>;

const titleFontSizeClassNames = {
  large: "text-3xl xl:text-[2.625rem]",
  medium: "text-2xl xl:text-[2rem]",
} as const satisfies Record<ServiceCardItem["titleFontSize"], string>;

export interface ServiceCardGridProps {
  className?: string;
  items: ServiceCardItem[];
}

export function ServiceCardGrid({ className, items }: ServiceCardGridProps) {
  return (
    <div
      className={cn(
        "grid gap-y-7",
        "md:gap-x-4",
        "md:grid-cols-2 md:grid-rows-[repeat(3,_minmax(0,_auto))]",
        "lg:grid-cols-3 lg:grid-rows-[repeat(2,_minmax(0,_auto))]",
        className,
      )}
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
            className="bg-[#F1F0EA] px-4 pt-4 pb-8 sm:px-7 sm:pt-7 sm:pb-14"
          >
            <div className="flex h-8 items-center">
              <hr className="flex-auto" />
              <div className="font-dm-serif-text flex h-8 w-[4.5rem] items-center justify-center text-xl whitespace-nowrap italic">
                ( {leftFillNum(no, 2)} )
              </div>
              <hr className="flex-auto" />
            </div>
            <h3
              className={join(
                "font-dm-serif-text flex h-16 items-center justify-center text-center",
                titleTrackingClassNames[titleTracking],
                titleFontSizeClassNames[titleFontSize],
              )}
            >
              {title}
            </h3>
            <p className="typography-body-md mt-3">{description}</p>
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
