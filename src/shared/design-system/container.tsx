import { type ComponentPropsWithRef } from "react";

import { cn } from "@/shared/design-system/lib/cn";

export function Container(props: ComponentPropsWithRef<"div">) {
  const { className, ...rest } = props;

  return (
    <div
      className={cn("container mx-auto px-(--side-space)", className)}
      {...rest}
    />
  );
}
