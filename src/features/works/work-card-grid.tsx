import { type ComponentPropsWithRef } from "react";

import { cn } from "@/shared/design-system/lib/cn";

export function WorkCardGrid(props: ComponentPropsWithRef<"div">) {
  const { className, ...rest } = props;
  return (
    <div
      className={cn(
        "flex flex-col gap-y-8",
        "md:grid md:grid-cols-2 md:gap-x-4 md:gap-y-10",
        "lg:grid-cols-3 lg:gap-x-4 lg:gap-y-12",
        className,
      )}
      {...rest}
    />
  );
}
