import { WorkCard, type WorkCardProps } from "@/features/works/work-card";
import { HideScrollbarOnTouchable } from "@/shared/design-system/hide-scrollbar-on-touchable";
import { cn } from "@/shared/design-system/lib/cn";
import { createImgSizes } from "@/shared/design-system/lib/create-img-sizes";

export interface WorkCardScrollViewProps {
  className?: string;
  items: Array<WorkCardProps & { id: string }>;
}

export function WorkCardScrollView({
  className,
  items,
}: WorkCardScrollViewProps) {
  return (
    <HideScrollbarOnTouchable
      className={cn(
        "flex space-x-3 overflow-x-auto pb-3 *:w-[85%] *:shrink-0 md:*:w-[60%]",
        "-mx-(--side-space) px-(--side-space) md:mx-0 md:px-0",
        "lg:grid lg:w-auto lg:grid-cols-3 lg:gap-x-4 lg:space-x-0 lg:gap-y-12 lg:overflow-x-visible lg:*:w-auto",
        className,
      )}
    >
      {items.map(({ id, ...props }) => (
        <WorkCard
          key={id}
          {...props}
          className="flex flex-col [&>a]:grow"
          imageSizes={createImgSizes({
            minWidthSizes: {
              "64rem": `${100 / 3}vw`, // width >= theme(--breakpoint-lg)
              "48rem": "50vw", // width >= theme(--breakpoint-md)
              "40rem": "100vw", // width >= theme(--breakpoint-sm)
            },
            fallback: "100vw",
          })}
        />
      ))}
    </HideScrollbarOnTouchable>
  );
}
