import { type ComponentPropsWithRef } from "react";

import { cn } from "@/shared/design-system/lib/cn";
import { createImgSizes } from "@/shared/design-system/lib/create-img-sizes";

import { WorkCard, type WorkCardProps } from "./work-card";

export interface WorkCardGridViewProps
  extends Omit<ComponentPropsWithRef<"div">, "children"> {
  items: Array<Omit<WorkCardProps, "imageSizes"> & { id: string }>;
}

export function WorkCardGridView(props: WorkCardGridViewProps) {
  const { className, items, ...rest } = props;
  return (
    <div
      className={cn(
        "flex flex-col gap-y-8",
        "md:grid md:grid-cols-2 md:gap-x-4 md:gap-y-10",
        "lg:grid-cols-3 lg:gap-x-4 lg:gap-y-12",
        className,
      )}
      {...rest}
    >
      {items.map(({ id, ...props }) => (
        <WorkCard
          key={id}
          className="md:row-span-2 md:grid md:grid-cols-1 md:grid-rows-subgrid md:gap-y-0"
          {...props}
          imageSizes={createImgSizes([
            ["64rem", `${100 / 3}vw`], // width >= theme(--breakpoint-lg)
            ["48rem", `${100 / 2}vw`], // width >= theme(--breakpoint-md)
            ["40rem", "100vw"], // width >= theme(--breakpoint-sm)
            "100vw",
          ])}
        />
      ))}
    </div>
  );
}
