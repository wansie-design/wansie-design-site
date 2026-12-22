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
        "grid",
        "gap-x-3 lg:gap-x-4",
        "-mx-(--side-space) px-(--side-space) md:mx-0 md:px-0",
        "grid-cols-[repeat(3,_85%)] overflow-x-auto md:grid-cols-[repeat(3,_60%)] lg:grid-cols-3 lg:overflow-x-visible",
        className,
      )}
    >
      {items.map(({ id, ...props }) => (
        <WorkCard
          key={id}
          {...props}
          className="m-mask row-span-2 grid grid-cols-1 grid-rows-subgrid gap-y-0"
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
