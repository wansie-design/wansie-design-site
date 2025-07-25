import { createImgSizes } from "@/shared/design-system/lib/create-img-sizes";

import { WorkCard, type WorkCardProps } from "./work-card";

export type WorkCardGridItemProps = Omit<
  WorkCardProps,
  "className" | "imageSizes"
>;

export function WorkCardGridItem(props: WorkCardGridItemProps) {
  return (
    <WorkCard
      className="md:row-span-2 md:grid md:grid-cols-1 md:grid-rows-subgrid md:gap-y-0"
      imageSizes={createImgSizes({
        minWidthSizes: {
          "64rem": `${100 / 3}vw`, // width >= theme(--breakpoint-lg)
          "48rem": "50vw", // width >= theme(--breakpoint-md)
          "40rem": "100vw", // width >= theme(--breakpoint-sm)
        },
        fallback: "100vw",
      })}
      {...props}
    />
  );
}
